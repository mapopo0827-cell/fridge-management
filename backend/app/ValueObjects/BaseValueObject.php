<?php

declare(strict_types=1);

namespace App\ValueObjects;

use Stringable;
use JsonSerializable;

/**
 * 基底のValueObjectクラス
 */
abstract readonly class BaseValueObject implements Stringable, JsonSerializable
{
    protected string $value;

    final public function __construct(string $value)
    {
        // 外部公開用のnormalizeを経由
        $normalized = static::normalizeValue($value);

        $this->assert($normalized);

        $this->value = $normalized;
    }

    /**
     * 外部からも使える正規化（SSOT）
     *
     * RateLimiter / Query / Factory などで使用する
     */
    public static function normalizeValue(string $value): string
    {
        return static::doNormalize($value);
    }

    /**
     * 実際の正規化ロジック（各VOでオーバーライド）
     */
    protected static function doNormalize(string $value): string
    {
        return $value;
    }

    /**
     * 値の妥当性を検証する
     */
    abstract protected function assert(string $value): void;

    final public function value(): string
    {
        return $this->value;
    }

    final public function equals(self $other): bool
    {
        return $this->value === $other->value;
    }

    final public function __toString(): string
    {
        return $this->value;
    }

    public function jsonSerialize(): mixed
    {
        return $this->value;
    }
}
