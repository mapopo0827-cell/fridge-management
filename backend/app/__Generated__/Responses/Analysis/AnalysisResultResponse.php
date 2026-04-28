<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Analysis;

use App\__Generated__\Enums\AnalysisStatus;
use App\__Generated__\Responses\Analysis\AnalysisCandidateItem;

/**
 * 画像解析結果のHTTPレスポンス
 *
 * @param AnalysisCandidateItem[] $foods
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class AnalysisResultResponse
{
    public function __construct(
        public string $id,
        public AnalysisStatus $status,
        public array $foods,
        public ?string $errorMessage,
    ) {}
}
