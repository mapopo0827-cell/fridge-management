<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\ImageAnalysis;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\AnalysisResult;

/**
 * 画像解析結果のクエリ
 */
final class AnalysisResultQuery extends BaseQuery
{
    /**
     * ID で解析結果を取得する。
     *
     * @param string $id 解析結果ID
     * @return AnalysisResult|null 解析結果
     */
    public function findById(string $id): ?AnalysisResult
    {
        return AnalysisResult::query()->find($id);
    }
}
