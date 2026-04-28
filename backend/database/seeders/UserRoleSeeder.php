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
        $adminRole = Role::where('name', 'admin')->first();
        $memberRole = Role::where('name', 'member')->first();

        $testUser = User::where('email', 'test@example.com')->first();
        $testUser->roles()->attach($adminRole);

        User::where('email', '!=', 'test@example.com')
            ->get()
            ->each(function (User $user) use ($memberRole) {
                $user->roles()->attach($memberRole);
            });
    }
}
