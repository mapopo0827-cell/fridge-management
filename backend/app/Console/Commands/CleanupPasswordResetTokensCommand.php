<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Infrastructure\Persistence\Auth\PasswordResetTokenQuery;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;

// TODO:ユーザー登録（user_registrations 的なテーブル）もクリーンアップは必須
final class CleanupPasswordResetTokensCommand extends Command
{
    protected $signature = 'password-reset:cleanup';

    protected $description = '期限切れまたは使用済みのパスワードリセットトークンを削除する';

    public function __construct(
        private readonly PasswordResetTokenQuery $passwordResetTokenQuery,
    ) {
        parent::__construct();
    }

    public function handle(): int
    {
        $now = CarbonImmutable::now();
        $retentionHours = (int) config('password_reset.used_token_retention_hours', 24);

        $deleted = $this->passwordResetTokenQuery->deleteExpiredAndOldUsed(
            now: $now,
            retentionHours: $retentionHours,
        );

        $this->info(sprintf('Deleted password reset tokens: %d', $deleted));

        return self::SUCCESS;
    }
}
