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

        $admin = Role::where('name', 'admin')->first();
        $admin->permissions()->attach($allPermissions);

        $manager = Role::where('name', 'manager')->first();
        $manager->permissions()->attach(
            $allPermissions->whereIn('name', [
                'inventory.view',
                'inventory.create',
                'inventory.update',
                'inventory.delete',
                'user.view',
            ])
        );

        $member = Role::where('name', 'member')->first();
        $member->permissions()->attach(
            $allPermissions->whereIn('name', [
                'inventory.view',
                'inventory.create',
                'inventory.update',
            ])
        );

        $viewer = Role::where('name', 'viewer')->first();
        $viewer->permissions()->attach(
            $allPermissions->whereIn('name', [
                'inventory.view',
            ])
        );
    }
}
