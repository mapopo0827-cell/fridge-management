<?php

declare(strict_types=1);

namespace App\ValueObjects;

use App\Exceptions\DomainException;

/**
 * PasswordのValueObjectクラス
 */
final readonly class Password extends BaseValueObject
{
    /**
     * パスワード形式を検証する。
     */
    protected function assert(string $value): void
    {
        if (mb_strlen($value) < 8 || mb_strlen($value) > 255) {
            throw new DomainException('パスワードは8文字以上255文字以下で入力してください');
        }

        if (!preg_match('/[A-Za-z]/', $value) || !preg_match('/\d/', $value)) {
            throw new DomainException('パスワードには英字と数字を含めてください');
        }
    }
}
