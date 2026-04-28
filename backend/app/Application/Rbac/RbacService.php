<?php

declare(strict_types=1);

namespace App\Application\Rbac;

use App\Application\BaseService;
use App\Models\Role;
use App\Models\User;

/**
 * RBAC（ロール・権限）のサービス
 */
final class RbacService extends BaseService
{
    /**
     * ユーザーにロールを付与する
     *
     * @param User $user ユーザー
     * @param string $roleId ロールID
     */
    public function assignRole(User $user, string $roleId): void
    {
        $this->transaction(function () use ($user, $roleId): void {
            $role = Role::query()->findOrFail($roleId);
            $user->roles()->syncWithoutDetaching([$role->id]);
        });
    }
}
