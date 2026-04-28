<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Container;
use App\Models\Food;
use App\Models\Inventory;
use App\Models\Unit;
use App\Models\User;
use Illuminate\Database\Seeder;

class InventorySeeder extends Seeder
{
    public function run(): void
    {
        $users = User::all();
        $foods = Food::all();
        $units = Unit::all();

        $users->each(function (User $user) use ($foods, $units) {
            $containers = Container::where('user_id', $user->id)->get();
            $selectedFoods = $foods->random(min(5, $foods->count()));

            $selectedFoods->each(function (Food $food) use ($user, $units, $containers) {
                Inventory::factory()->create([
                    'user_id' => $user->id,
                    'food_id' => $food->id,
                    'container_id' => $containers->random()->id,
                    'unit_id' => $units->random()->id,
                ]);
            });
        });
    }
}
