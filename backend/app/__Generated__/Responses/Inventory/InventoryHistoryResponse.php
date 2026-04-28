<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Inventory;

use App\__Generated__\Enums\EventType;

/**
 * 在庫履歴のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class InventoryHistoryResponse
{
    public function __construct(
        public string $id,
        public string $inventoryId,
        public EventType $eventType,
        public array $payload,
        public string $operatedBy,
        public string $createdAt,
    ) {}
}
