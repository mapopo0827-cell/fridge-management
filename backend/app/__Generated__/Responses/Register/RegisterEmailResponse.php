<?php

declare(strict_types=1);

namespace App\__Generated__\Responses\Register;

/**
 * 登録メール送信レスポンス
 *
 * ⚠️ AUTO-GENERATED — DO NOT EDIT MANUALLY.
 * Re-run: just openapi-php-dto
 */
final readonly class RegisterEmailResponse
{
    public function __construct(
        public bool $success,
        public Data $data,
        public ?array $error,
    ) {}
}
