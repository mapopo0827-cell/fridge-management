<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Rbac;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\Permission;
use App\Models\Role;

/**
 * RBAC のクエリ
 */
final class RbacQuery extends BaseQuery
{
    /**
     * ロール一覧を取得する。
     *
     * @return array{items: list<array{id: string, name: string, createdAt: ?string, updatedAt: ?string}>}
     */
    public function allRoles(): array
    {
        $roles = Role::query()
            ->orderBy('created_at', 'desc')
            ->get();

        return [
            'items' => $roles->map(fn(Role $role) => [
                'id' => $role->id,
                'name' => $role->name,
                'createdAt' => $role->created_at?->toIso8601String(),
                'updatedAt' => $role->updated_at?->toIso8601String(),
            ])->all(),
        ];
    }

    /**
     * 権限一覧を取得する。
     *
     * @return array{items: list<array{id: string, name: string, createdAt: ?string, updatedAt: ?string}>}
     */
    public function allPermissions(): array
    {
        $permissions = Permission::query()
            ->orderBy('created_at', 'desc')
            ->get();

        return [
            'items' => $permissions->map(fn(Permission $permission) => [
                'id' => $permission->id,
                'name' => $permission->name,
                'createdAt' => $permission->created_at?->toIso8601String(),
                'updatedAt' => $permission->updated_at?->toIso8601String(),
            ])->all(),
        ];
    }
}
