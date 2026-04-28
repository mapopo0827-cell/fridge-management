<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Container;

use App\__Generated__\Enums\ContainerType;

/**
 * 保管場所情報のHTTPレスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class ContainerResponse
{
    public function __construct(
        public string $id,
        public string $userId,
        public string $name,
        public ContainerType $type,
        public string $createdAt,
        public string $updatedAt,
    ) {}
}
