<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * カテゴリ一覧のソート対象カラム
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/CategorySort.yaml
 */
enum CategorySort: string
{
        case NAME = 'name';
    case CREATED_AT = 'created_at';
    case UPDATED_AT = 'updated_at';
}
