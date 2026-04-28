<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Inventory;

use App\__Generated__\Responses\Container\ContainerResponse;
use App\__Generated__\Responses\Food\FoodResponse;

/**
 * 在庫情報のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class InventoryResponse
{
    public function __construct(
        public string $id,
        public string $userId,
        public string $foodId,
        public string $containerId,
        public string $unitId,
        public int $quantity,
        public string $createdAt,
        public string $updatedAt,
        public ?string $expiredAt = null,
        public ?string $lotNo = null,
        public ?FoodResponse $food = null,
        public ?ContainerResponse $container = null,
    ) {}
}
