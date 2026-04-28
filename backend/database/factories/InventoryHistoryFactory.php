<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Inventory;
use App\Models\InventoryHistory;
use App\Models\User;
use App\__Generated__\Enums\EventType;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<InventoryHistory>
 */
class InventoryHistoryFactory extends Factory
{
    protected $model = InventoryHistory::class;

    public function definition(): array
    {
        return [
            'inventory_id' => Inventory::factory(),
            'event_type' => fake()->randomElement(
                array_column(EventType::cases(), 'value'),
            ),
            'payload' => [
                'before' => [
                    'quantity' => fake()->numberBetween(1, 500),
                    'container_id' => (string) Str::ulid(),
                ],
                'after' => [
                    'quantity' => fake()->numberBetween(1, 500),
                    'container_id' => (string) Str::ulid(),
                ],
            ],
            'operated_by' => User::factory(),
            'created_at' => now(),
        ];
    }
}
