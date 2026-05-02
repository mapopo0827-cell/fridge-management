<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Auth;

use App\Models\PasswordResetToken;
use App\Infrastructure\Persistence\Repository\BaseRepository;
use Carbon\CarbonImmutable;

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

    public function markAsUsed(string $id, CarbonImmutable $now): void
    {
        PasswordResetToken::query()
            ->where('id', $id)
            ->update([
                'used_at' => $now,
                'updated_at' => $now,
            ]);
    }
}
