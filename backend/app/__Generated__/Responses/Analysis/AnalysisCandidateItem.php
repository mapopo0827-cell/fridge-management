<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Analysis;

/**
 * 画像解析候補アイテムのHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class AnalysisCandidateItem
{
    public function __construct(
        public string $name,
        public int $quantity,
    ) {}
}
