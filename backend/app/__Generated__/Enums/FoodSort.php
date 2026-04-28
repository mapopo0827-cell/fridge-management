<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * 食材一覧のソート対象カラム
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/FoodSort.yaml
 */
enum FoodSort: string
{
        case NAME = 'name';
    case CREATED_AT = 'created_at';
    case UPDATED_AT = 'updated_at';
}
