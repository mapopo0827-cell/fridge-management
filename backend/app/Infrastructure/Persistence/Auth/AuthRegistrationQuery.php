<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Auth;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\UserRegistration;
use App\ValueObjects\Email;

final class AuthRegistrationQuery extends BaseQuery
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
}
