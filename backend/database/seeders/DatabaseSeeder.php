<?php

declare(strict_types=1);

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            $this->call([
                UnitSeeder::class,
                RoleSeeder::class,
                PermissionSeeder::class,
                CategorySeeder::class,
                FoodSeeder::class,
                UserSeeder::class,
                ContainerSeeder::class,
                InventorySeeder::class,
                InventoryHistorySeeder::class,

                // RBAC pivot tables
                RolePermissionSeeder::class,
                UserRoleSeeder::class,
            ]);
        });
    }
}
