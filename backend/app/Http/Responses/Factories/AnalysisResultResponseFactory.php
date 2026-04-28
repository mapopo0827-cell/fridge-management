<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Enums\AnalysisStatus;
use App\__Generated__\Responses\Analysis\AnalysisCandidateItem;
use App\__Generated__\Responses\Analysis\AnalysisResultResponse;
use App\__Generated__\Responses\Image\ImageUploadResponse;
use App\Data\ImageAnalysis\AnalysisResultData;

/**
 * 画像解析レスポンスファクトリ
 */
class AnalysisResultResponseFactory
{
    /**
     * リクエスト受付レスポンスを生成する。
     *
     * @param string $id 解析結果ID
     * @return ImageUploadResponse
     */
    public function fromRequest(string $id): ImageUploadResponse
    {
        return new ImageUploadResponse(
            id: $id,
            status: AnalysisStatus::PENDING,
        );
    }

    /**
     * 解析結果のレスポンスを生成する。
     *
     * @param AnalysisResultData $data 解析結果DTO
     * @return AnalysisResultResponse
     */
    public function fromResult(AnalysisResultData $data): AnalysisResultResponse
    {
        return new AnalysisResultResponse(
            id: $data->id,
            status: AnalysisStatus::from($data->status),
            foods: array_map(
                static fn($food) => new AnalysisCandidateItem(
                    name: $food->name,
                    quantity: $food->quantity,
                ),
                $data->foods,
            ),
            errorMessage: $data->errorMessage,
        );
    }
}
