<?php

declare(strict_types=1);

namespace App\Http\Controllers\ImageAnalysis;

use App\Application\ImageAnalysis\ImageAnalysisService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\ImageAnalysis\ImageUploadRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\AnalysisResultResponseFactory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

/**
 * 画像解析コントローラー
 */
final class ImageAnalysisController extends BaseController
{
    public function __construct(
        private readonly ImageAnalysisService $service,
        private readonly AnalysisResultResponseFactory $factory,
    ) {}

    /**
     * 画像をアップロードして解析を開始する。
     */
    public function upload(ImageUploadRequest $request): JsonResponse
    {
        $id = $this->service->request(
            user: $this->resolveAuthUser(),
            image: $request->file('image'),
        );

        return ApiResponse::success(
            data: $this->factory->fromRequest($id),
            status: Response::HTTP_ACCEPTED,
        );
    }

    /**
     * 解析結果を取得する。
     */
    public function result(string $analysisId): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromResult(
                data: $this->service->get(id: $analysisId),
            ),
        );
    }
}
