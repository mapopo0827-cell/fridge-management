<?php

declare(strict_types=1);

namespace App\Jobs;

use App\__Generated__\Enums\AnalysisStatus;
use App\Infrastructure\ImageAnalysis\Contracts\ImageAnalyzerInterface;
use App\Infrastructure\ImageAnalysis\Exceptions\AiServiceException;
use App\Infrastructure\ImageAnalysis\Parser\AiResponseParser;
use App\Models\AnalysisResult;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

/**
 * 画像解析ジョブ
 *
 * 薄いジョブ。ロジックはInfrastructure層に委譲する。
 * - 冪等性チェック（completed/failedはスキップ）
 * - status更新（pending → processing → completed / failed）
 * - リトライ不要な例外は即 fail()
 * - 画像削除はJob完了後のみ
 * 
 * TODO:確認
 */
final class AnalyzeImageJob implements ShouldQueue
{
    use Dispatchable;
    use InteractsWithQueue;
    use Queueable;
    use SerializesModels;

    public int $timeout = 120;

    public int $tries = 3;

    /** @var int[] リトライ間隔（秒） */
    public array $backoff = [10, 30, 60];

    public function __construct(
        private readonly string $analysisResultId,
    ) {
        $this->onQueue('ai');
    }

    public function handle(
        ImageAnalyzerInterface $client,
        AiResponseParser $parser,
    ): void {
        $result = AnalysisResult::query()->findOrFail($this->analysisResultId);

        // 冪等性チェック: completed は処理済み、failed は手動復旧を待つ
        if ($result->status === AnalysisStatus::COMPLETED) {
            Log::channel('ai-service')->info('画像解析スキップ（処理済み）', [
                'analysis_id' => $result->id,
            ]);
            return;
        }

        // pending → processing に遷移
        if ($result->status === AnalysisStatus::PENDING) {
            $result->update(['status' => AnalysisStatus::PROCESSING]);
        }

        Log::channel('ai-service')->info('画像解析ジョブ開始', [
            'analysis_id' => $result->id,
            'image_path' => $result->image_path,
            'attempt' => $this->attempts(),
        ]);

        try {
            $rawResponse = $client->analyze(
                imagePath: $result->image_path,
                contextId: $result->id,
            );

            $foods = $parser->parse($rawResponse);

            DB::transaction(function () use ($result, $foods) {
                $result->update([
                    'status' => AnalysisStatus::COMPLETED,
                    'result_json' => array_map(
                        fn($food) => $food->jsonSerialize(),
                        $foods,
                    ),
                ]);
            });

            // 完了後に画像を削除
            Storage::delete($result->image_path);

            Log::channel('ai-service')->info('画像解析ジョブ完了', [
                'analysis_id' => $result->id,
                'foods_count' => count($foods),
            ]);
        } catch (AiServiceException $e) {
            // リトライ不要な例外は即失敗
            if (!$e->isRetryable()) {
                $this->markFailed($result, $e);
                $this->fail($e);
                return;
            }

            Log::channel('ai-service')->warning('画像解析リトライ予定', [
                'analysis_id' => $result->id,
                'attempt' => $this->attempts(),
                'message' => $e->getMessage(),
            ]);

            throw $e;
        }
    }

    /**
     * 全リトライ失敗後に呼ばれる。
     */
    public function failed(\Throwable $exception): void
    {
        $result = AnalysisResult::query()->find($this->analysisResultId);

        if ($result !== null) {
            $this->markFailed($result, $exception);
        }

        Log::channel('ai-service')->error('画像解析ジョブ最終失敗', [
            'analysis_id' => $this->analysisResultId,
            'message' => $exception->getMessage(),
        ]);
    }

    private function markFailed(AnalysisResult $result, \Throwable $exception): void
    {
        if ($result->status === AnalysisStatus::COMPLETED) {
            return;
        }

        $result->update([
            'status' => AnalysisStatus::FAILED,
            'error_message' => mb_substr($exception->getMessage(), 0, 500),
        ]);
    }
}
