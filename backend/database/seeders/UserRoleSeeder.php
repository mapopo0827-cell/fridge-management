<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Seeder;

class UserRoleSeeder extends Seeder
{
    public function run(): void
    {
        $adminRole = Role::where('name', 'admin')->firstOrFail();
        $memberRole = Role::where('name', 'member')->firstOrFail();

        $testUser = User::where('email', 'test@example.com')->firstOrFail();

        $testUser->roles()->sync([$adminRole->id]);

        User::where('email', '!=', 'test@example.com')
            ->get()
            ->each(function (User $user) use ($memberRole) {
                $user->roles()->sync([$memberRole->id]);
            });
    }
}
