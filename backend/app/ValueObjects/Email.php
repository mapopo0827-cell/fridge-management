<?php

declare(strict_types=1);

namespace App\ValueObjects;

use App\Exceptions\DomainException;

/**
 * EmailのValueObjectクラス
 */
final readonly class Email extends BaseValueObject
{
    public static function normalize(string $value): string
    {
        return mb_strtolower(trim($value));
    }

    public static function fromNormalized(string $value): self
    {
        return new self(self::normalize($value));
    }

    protected function assert(string $value): void
    {
        if (!filter_var($value, FILTER_VALIDATE_EMAIL)) {
            throw new DomainException("Invalid email format.");
        }
    }

    public function prefix(): string
    {
        $prefix = explode('@', $this->value)[0] ?? 'user';

        return trim($prefix) !== ''
            ? mb_substr(trim($prefix), 0, 255)
            : 'user';
    }
}
