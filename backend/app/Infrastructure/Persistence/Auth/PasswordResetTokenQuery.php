<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Auth;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\PasswordResetToken;
use Carbon\CarbonImmutable;

final class PasswordResetTokenQuery extends BaseQuery
{
    public function findValidToken(
        string $email,
        string $tokenHash,
        CarbonImmutable $now,
    ): ?PasswordResetToken {
        return PasswordResetToken::query()
            ->where('email', $email)
            ->where('token_hash', $tokenHash)
            ->whereNull('used_at')
            ->where('expires_at', '>', $now)
            ->lockForUpdate()
            ->first();
    }

    public function invalidateActiveTokens(
        string $email,
        CarbonImmutable $now,
    ): int {
        return PasswordResetToken::query()
            ->where('email', $email)
            ->whereNull('used_at')
            ->update([
                'used_at' => $now,
                'updated_at' => $now,
            ]);
    }

    public function invalidateOtherTokens(
        string $email,
        string $excludeId,
        CarbonImmutable $now,
    ): int {
        return PasswordResetToken::query()
            ->where('email', $email)
            ->whereNull('used_at')
            ->where('id', '!=', $excludeId)
            ->update([
                'used_at' => $now,
                'updated_at' => $now,
            ]);
    }

    public function deleteExpiredAndOldUsed(
        CarbonImmutable $now,
        int $retentionHours
    ): int {
        return PasswordResetToken::query()
            ->where(function ($query) use ($now, $retentionHours): void {
                $query
                    ->where('expires_at', '<', $now)
                    ->orWhere(function ($usedQuery) use ($now, $retentionHours): void {
                        $usedQuery
                            ->whereNotNull('used_at')
                            ->where('used_at', '<', $now->subHours($retentionHours));
                    });
            })
            ->delete();
    }
}
