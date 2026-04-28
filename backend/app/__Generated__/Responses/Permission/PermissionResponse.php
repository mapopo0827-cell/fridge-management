<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Permission;

/**
 * 権限情報のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class PermissionResponse
{
    public function __construct(
        public string $id,
        public string $name,
        public string $createdAt,
        public string $updatedAt,
    ) {}
}
