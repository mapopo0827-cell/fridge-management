<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Unit;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Unit>
 */
class UnitFactory extends Factory
{
    protected $model = Unit::class;

    public function definition(): array
    {
        $units = [
            ['name' => 'g',   'type' => 'weight', 'base_ratio' => 1.0],
            ['name' => 'kg',  'type' => 'weight', 'base_ratio' => 1000.0],
            ['name' => 'ml',  'type' => 'volume', 'base_ratio' => 1.0],
            ['name' => 'L',   'type' => 'volume', 'base_ratio' => 1000.0],
            ['name' => '個',  'type' => 'count',  'base_ratio' => 1.0],
            ['name' => 'パック', 'type' => 'count', 'base_ratio' => 1.0],
        ];

        $unit = fake()->randomElement($units);

        return [
            'name'       => $unit['name'],
            'type'       => $unit['type'],
            'base_ratio' => $unit['base_ratio'],
        ];
    }
}
