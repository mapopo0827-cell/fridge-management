<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\ImageAnalysis;

use App\Models\AnalysisResult;
use App\Infrastructure\Persistence\Repository\BaseRepository;

/**
 * 画像解析結果のリポジトリ
 */
final class AnalysisResultRepository extends BaseRepository
{
    /**
     * @return class-string<AnalysisResult>
     */
    protected function modelClass(): string
    {
        return AnalysisResult::class;
    }
}
