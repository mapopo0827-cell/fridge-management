<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * 在庫履歴のイベント種別
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/EventType.yaml
 */
enum EventType: string
{
        case CREATED = 'created';
    case CONSUMED = 'consumed';
    case MOVED = 'moved';
    case EXPIRED = 'expired';
    case DISCARDED = 'discarded';
    case DELETED = 'deleted';
    case UPDATED = 'updated';
}
