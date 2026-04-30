<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'id' => '01kq-fixed-user-id',
                'name' => 'テストユーザー',
                'password' => Hash::make('Password@123'),
            ]
        );

        User::factory()
            ->count(4)
            ->create();
    }
}
