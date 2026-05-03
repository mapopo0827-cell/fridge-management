<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Exceptions\DomainException;
use App\Models\PasswordResetToken;
use App\Models\User;

final class PasswordResetGuard
{
    /**
     * トークンの有効性チェック
     */
    public function assertValidToken(?PasswordResetToken $token): void
    {
        if (!$token instanceof PasswordResetToken) {
            throw new DomainException(
                'トークンが無効または期限切れです',
                'PASSWORD_RESET_TOKEN_INVALID'
            );
        }
    }

    /**
     * ユーザー存在チェック
     */
    public function assertUserExists(?User $user): void
    {
        if (!$user instanceof User) {
            // NOTE: セキュリティ的にトークンエラーと同一メッセージにする
            throw new DomainException(
                'トークンが無効または期限切れです',
                'PASSWORD_RESET_TOKEN_INVALID'
            );
        }
    }

    /**
     * パスワード一致チェック
     */
    public function assertPasswordMatched(string $password, string $confirmation): void
    {
        if ($password !== $confirmation) {
            throw new DomainException(
                'パスワードが一致しません',
                'PASSWORD_MISMATCH'
            );
        }
    }
}
