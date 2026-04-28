<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Container;
use App\Models\User;
use App\__Generated__\Enums\ContainerType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Container>
 */
class ContainerFactory extends Factory
{
    protected $model = Container::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'name' => fake()->randomElement(['冷蔵庫A', '冷凍庫', '常温棚', '冷蔵庫B']),
            'type' => fake()->randomElement(
                array_column(ContainerType::cases(), 'value'),
            ),
        ];
    }
}
