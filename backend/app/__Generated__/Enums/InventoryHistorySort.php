<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * 在庫履歴一覧のソート対象カラム
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/InventoryHistorySort.yaml
 */
enum InventoryHistorySort: string
{
        case EVENT_TYPE = 'event_type';
    case CREATED_AT = 'created_at';
}
