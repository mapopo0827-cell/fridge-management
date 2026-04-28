<?php

declare(strict_types=1);

namespace App\Infrastructure\ImageAnalysis\Client;

use App\Infrastructure\ImageAnalysis\Contracts\ImageAnalyzerInterface;
use App\Infrastructure\ImageAnalysis\Exceptions\AiServiceException;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;

/**
 * OpenAI API HTTPクライアント
 *
 * HTTP通信のみ担当。レスポンスの整形・検証はParserに委譲する。
 * Storage facade経由で画像を取得するため、local/S3で挙動差異なし。
 */
final class AiServiceClient implements ImageAnalyzerInterface
{
    private const TIMEOUT_SECONDS = 60;
    private const RETRY_TIMES = 2;
    private const RETRY_SLEEP_MS = 1000;
    private const MAX_IMAGE_DIMENSION = 1024;
    private const JPEG_QUALITY = 75;

    public function analyze(string $imagePath, ?string $contextId = null): array
    {
        if (!Storage::exists($imagePath)) {
            throw AiServiceException::imageNotFound($imagePath);
        }

        $contents = Storage::get($imagePath);
        $base64Image = $this->compressAndEncode($contents);

        try {
            $response = Http::timeout(self::TIMEOUT_SECONDS)
                ->retry(self::RETRY_TIMES, self::RETRY_SLEEP_MS)
                ->withToken(config('services.openai.key'))
                ->post(config('services.openai.endpoint'), [
                    'model' => config('services.openai.model'),
                    'input' => [
                        [
                            'role' => 'user',
                            'content' => [
                                [
                                    'type' => 'input_text',
                                    'text' => 'この画像に写っている食材を全て検出し、JSON形式で返してください。',
                                ],
                                [
                                    'type' => 'input_image',
                                    'image_url' => "data:image/jpeg;base64,{$base64Image}",
                                ],
                            ],
                        ],
                    ],
                    'text' => [
                        'format' => [
                            'type' => 'json_schema',
                            'name' => 'food_detection',
                            'strict' => true,
                            'schema' => [
                                'type' => 'object',
                                'properties' => [
                                    'foods' => [
                                        'type' => 'array',
                                        'items' => [
                                            'type' => 'object',
                                            'properties' => [
                                                'name' => ['type' => 'string'],
                                                'quantity' => ['type' => 'integer'],
                                            ],
                                            'required' => ['name', 'quantity'],
                                            'additionalProperties' => false,
                                        ],
                                    ],
                                ],
                                'required' => ['foods'],
                                'additionalProperties' => false,
                            ],
                        ],
                    ],
                ]);

            if (!$response->successful()) {
                Log::channel('ai-service')->error('OpenAI API: リクエスト失敗', [
                    'status' => $response->status(),
                    'analysis_id' => $contextId,
                    'image_path' => $imagePath,
                ]);

                throw AiServiceException::requestFailed(
                    $response->status(),
                    $response->body(),
                );
            }

            $json = $response->json();

            if (!is_array($json)) {
                throw AiServiceException::invalidResponse();
            }

            return $json;
        } catch (AiServiceException $e) {
            throw $e;
        } catch (\Throwable $e) {
            Log::channel('ai-service')->error('OpenAI API: 通信エラー', [
                'message' => $e->getMessage(),
                'analysis_id' => $contextId,
                'image_path' => $imagePath,
            ]);

            throw AiServiceException::communicationError($e->getMessage(), $e);
        }
    }

    /**
     * 画像バイナリを圧縮してbase64エンコードする。
     */
    private function compressAndEncode(string $contents): string
    {
        $source = @imagecreatefromstring($contents);

        if ($source === false) {
            return base64_encode($contents);
        }

        $width = imagesx($source);
        $height = imagesy($source);

        if ($width > self::MAX_IMAGE_DIMENSION || $height > self::MAX_IMAGE_DIMENSION) {
            $ratio = min(self::MAX_IMAGE_DIMENSION / $width, self::MAX_IMAGE_DIMENSION / $height);
            $newWidth = (int) ($width * $ratio);
            $newHeight = (int) ($height * $ratio);
            $resized = imagecreatetruecolor($newWidth, $newHeight);
            imagecopyresampled($resized, $source, 0, 0, 0, 0, $newWidth, $newHeight, $width, $height);
            imagedestroy($source);
            $source = $resized;
        }

        ob_start();
        imagejpeg($source, null, self::JPEG_QUALITY);
        $compressed = ob_get_clean();
        imagedestroy($source);

        return base64_encode($compressed);
    }
}
