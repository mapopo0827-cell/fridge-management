<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * 在庫一覧のソート対象カラム
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/InventorySort.yaml
 */
enum InventorySort: string
{
        case QUANTITY = 'quantity';
    case EXPIRED_AT = 'expired_at';
    case CREATED_AT = 'created_at';
    case UPDATED_AT = 'updated_at';
}
