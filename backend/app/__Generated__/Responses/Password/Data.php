<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Password;

/**
 * Data DTO
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class Data
{
    public function __construct(
        public string $message,
        public int $expiresIn,
    ) {}
}
