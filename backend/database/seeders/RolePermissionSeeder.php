<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Role;
use App\Models\Permission;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    public function run(): void
    {
        $allPermissions = Permission::all();

        $admin = Role::where('name', 'admin')->firstOrFail();
        $admin->permissions()->sync($allPermissions->pluck('id')->toArray());

        $manager = Role::where('name', 'manager')->firstOrFail();
        $manager->permissions()->sync(
            Permission::whereIn('name', [
                'inventory.view',
                'inventory.create',
                'inventory.update',
                'inventory.delete',
                'user.view',
            ])->pluck('id')->toArray()
        );

        $member = Role::where('name', 'member')->firstOrFail();
        $member->permissions()->sync(
            Permission::whereIn('name', [
                'inventory.view',
                'inventory.create',
                'inventory.update',
            ])->pluck('id')->toArray()
        );

        $viewer = Role::where('name', 'viewer')->firstOrFail();
        $viewer->permissions()->sync(
            Permission::whereIn('name', [
                'inventory.view',
            ])->pluck('id')->toArray()
        );
    }
}
