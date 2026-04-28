<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\User;

/**
 * ユーザーの認可ポリシー
 */
class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, User $model): bool
    {
        return true;
    }

    public function update(User $user, User $model): bool
    {
        return $user->id === $model->id
            || $user->roles->contains('name', 'admin');
    }

    public function delete(User $user, User $model): bool
    {
        return $user->roles->contains('name', 'admin')
            && $user->id !== $model->id;
    }
}
