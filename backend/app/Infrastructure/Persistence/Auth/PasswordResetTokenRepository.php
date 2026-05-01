<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Auth;

use App\Models\PasswordResetToken;
use App\Infrastructure\Persistence\Repository\BaseRepository;

/**
 * パスワードリセットトークンのリポジトリ
 */
final class PasswordResetTokenRepository extends BaseRepository
{
    /**
     * @return class-string<PasswordResetToken>
     */
    protected function modelClass(): string
    {
        return PasswordResetToken::class;
    }
}
