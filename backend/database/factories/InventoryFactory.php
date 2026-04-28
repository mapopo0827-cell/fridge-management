<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Container;
use App\Models\Food;
use App\Models\Inventory;
use App\Models\Unit;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Inventory>
 */
class InventoryFactory extends Factory
{
    protected $model = Inventory::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'food_id' => Food::factory(),
            'container_id' => Container::factory(),
            'unit_id' => Unit::factory(),
            'quantity' => fake()->numberBetween(1, 500),
            'expired_at' => fake()->optional(0.7)->dateTimeBetween('now', '+30 days'),
            'lot_no' => fake()->optional(0.5)->numerify('LOT-######'),
        ];
    }
}
