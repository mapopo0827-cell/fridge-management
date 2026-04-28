<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Category;

/**
 * カテゴリ情報のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class CategoryResponse
{
    public function __construct(
        public string $id,
        public string $name,
        public string $createdAt,
        public string $updatedAt,
    ) {}
}
