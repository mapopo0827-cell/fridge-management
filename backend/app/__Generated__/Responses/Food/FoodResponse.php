<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Food;

/**
 * 食材情報のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class FoodResponse
{
    public function __construct(
        public string $id,
        public string $name,
        public ?string $categoryId,
        public string $createdAt,
        public string $updatedAt,
        public ?string $categoryName = null,
    ) {}
}
