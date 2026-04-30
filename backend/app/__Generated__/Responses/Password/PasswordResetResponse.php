<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Password;

/**
 * パスワードリセットメール送信レスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class PasswordResetResponse
{
    public function __construct(
        public bool $success,
        public Data $data,
        public ?array $error,
    ) {}
}
