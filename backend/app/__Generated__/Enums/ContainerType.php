<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * 保管場所の種別
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/ContainerType.yaml
 */
enum ContainerType: string
{
        case FRIDGE = 'fridge';
    case FREEZER = 'freezer';
    case ROOM = 'room';
}
