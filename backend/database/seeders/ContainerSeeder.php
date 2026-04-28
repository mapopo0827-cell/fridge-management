<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Container;
use App\Models\User;
use App\__Generated__\Enums\ContainerType;
use Illuminate\Database\Seeder;

class ContainerSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::all();

        $users->each(function (User $user) {
            Container::factory()->create([
                'user_id' => $user->id,
                'name' => '冷蔵庫A',
                'type' => ContainerType::FRIDGE->value,
            ]);

            Container::factory()->create([
                'user_id' => $user->id,
                'name' => '冷凍庫',
                'type' => ContainerType::FREEZER->value,
            ]);

            Container::factory()->create([
                'user_id' => $user->id,
                'name' => '常温棚',
                'type' => ContainerType::ROOM->value,
            ]);
        });
    }
}
