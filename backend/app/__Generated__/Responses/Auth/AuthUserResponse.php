<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Auth;

/**
 * 認証済みユーザー情報
 *
 * @param string[] $roles
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class AuthUserResponse
{
    public function __construct(
        public string $id,
        public string $name,
        public string $email,
        public array $roles,
        public ?string $createdAt = null,
        public ?string $updatedAt = null,
    ) {}
}
