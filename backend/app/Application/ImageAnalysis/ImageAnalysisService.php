<?php

declare(strict_types=1);

namespace App\Application\ImageAnalysis;

use App\Application\BaseService;
use App\Data\ImageAnalysis\AnalysisResultData;
use App\Exceptions\DomainException;
use App\Infrastructure\Persistence\ImageAnalysis\AnalysisResultRepository;
use App\Infrastructure\Persistence\ImageAnalysis\AnalysisResultQuery;
use App\Jobs\AnalyzeImageJob;
use App\Models\User;
use Illuminate\Http\UploadedFile;

/**
 * 画像解析サービス
 */
final class ImageAnalysisService extends BaseService
{
    public function __construct(
        private readonly AnalysisResultQuery $query,
        private readonly AnalysisResultRepository $repository,
    ) {}

    protected function logChannel(): string
    {
        return 'ai-service';
    }

    /**
     * 画像を受け取り、pendingレコード作成 → Job dispatchを行う。
     *
     * @param User $user 認証済みユーザー
     * @param UploadedFile $image アップロード画像
     * @return string 解析結果ID
     */
    public function request(User $user, UploadedFile $image): string
    {
        $imagePath = $image->store('analysis_images', 'local');

        $analysisResult = $this->transaction(function () use ($user, $imagePath) {
            return $this->repository->create([
                'user_id' => $user->id,
                'image_path' => $imagePath,
                'status' => 'pending',
            ]);
        });

        AnalyzeImageJob::dispatch($analysisResult->id);

        $this->log('画像解析ジョブをディスパッチしました', [
            'id' => $analysisResult->id,
            'user_id' => $user->id,
        ]);

        return $analysisResult->id;
    }

    /**
     * IDで解析結果DTOを取得する。
     *
     * @param string $id 解析結果ID
     * @return AnalysisResultData 解析結果DTO
     *
     * @throws DomainException 解析結果が見つからない場合
     */
    public function get(string $id): AnalysisResultData
    {
        $result = $this->query->findById(id: $id);

        if ($result === null) {
            throw new DomainException('解析結果が見つかりません', 'ANALYSIS_NOT_FOUND');
        }

        return AnalysisResultData::fromModel($result);
    }
}
