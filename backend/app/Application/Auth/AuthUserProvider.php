<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Models\User;
use Illuminate\Auth\AuthenticationException;

final class AuthUserProvider
{
    public function getAuthUser(): User
    {
        /** @var User|null $user */
        $user = auth()->user();

        if (! $user instanceof User) {
            throw new AuthenticationException('ログインしていません');
        }

        return $user;
    }
}
