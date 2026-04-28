<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Image;

use App\__Generated__\Enums\AnalysisStatus;

/**
 * 画像解析受付のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class ImageUploadResponse
{
    public function __construct(
        public string $id,
        public AnalysisStatus $status,
    ) {}
}
