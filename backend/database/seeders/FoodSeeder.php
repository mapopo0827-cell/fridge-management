<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Food;
use App\Models\User;
use Illuminate\Database\Seeder;

class FoodSeeder extends Seeder
{
    public function run(): void
    {
        User::query()->each(function (User $user): void {
            Food::factory()
                ->count(20)
                ->create([
                    'user_id' => $user->id,
                ]);
        });
    }
}
