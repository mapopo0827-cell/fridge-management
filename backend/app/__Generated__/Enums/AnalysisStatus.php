<?php

declare(strict_types=1);

namespace App\__Generated__\Enums;

/**
 * 画像解析のステータス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-enums
 * Source: openapi/components/enums/AnalysisStatus.yaml
 */
enum AnalysisStatus: string
{
        case PENDING = 'pending';
    case PROCESSING = 'processing';
    case COMPLETED = 'completed';
    case FAILED = 'failed';
}
