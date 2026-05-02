<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Auth;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\UserRegistration;
use App\ValueObjects\Email;

final class UserRegistrationQuery extends BaseQuery
{
    public function findById(string $registrationId): ?UserRegistration
    {
        return UserRegistration::query()->find($registrationId);
    }

    public function findByEmail(Email $email): ?UserRegistration
    {
        return UserRegistration::query()
            ->where('email', $email->value())
            ->first();
    }

    public function deleteExpiredUnverified(\Carbon\CarbonImmutable $now): int
    {
        return UserRegistration::query()
            ->whereNull('email_verified_at')
            ->whereNull('completed_at')
            ->where('status', UserRegistration::STATUS_PENDING_EMAIL)
            ->where('verification_expires_at', '<', $now)
            ->delete();
    }
}
