<?php

declare(strict_types=1);

namespace App\ValueObjects;

use App\Exceptions\DomainException;

/**
 * 認証トークンのValueObjectクラス
 */
final readonly class VerificationToken extends BaseValueObject
{
    public static function generate(): self
    {
        return new self(bin2hex(random_bytes(32)));
    }

    public function hashed(): string
    {
        return hash('sha256', $this->value);
    }

    /**
     * トークン形式を検証する。
     */
    protected function assert(string $value): void
    {
        if ($value === '' || mb_strlen($value) < 32) {
            throw new DomainException('認証トークンの形式が不正です');
        }
    }
}
