<?php

declare(strict_types=1);

namespace App\Console\Commands;

use App\Infrastructure\Persistence\Auth\UserRegistrationQuery;
use Carbon\CarbonImmutable;
use Illuminate\Console\Command;

final class CleanupUserRegistrationsCommand extends Command
{
    protected $signature = 'user-registrations:cleanup';

    protected $description = '期限切れの未完了ユーザー登録データを削除する';

    public function __construct(
        private readonly UserRegistrationQuery $userRegistrationQuery,
    ) {
        parent::__construct();
    }

    public function handle(): int
    {
        $now = CarbonImmutable::now();

        $deleted = $this->userRegistrationQuery->deleteExpiredUnverified($now);

        $this->info(sprintf('Deleted user registrations: %d', $deleted));

        return self::SUCCESS;
    }
}
