<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Unit;
use Illuminate\Database\Seeder;

class UnitSeeder extends Seeder
{
    public function run(): void
    {
        $units = [
            ['name' => 'g',   'type' => 'weight', 'base_ratio' => 1.0],
            ['name' => 'kg',  'type' => 'weight', 'base_ratio' => 1000.0],
            ['name' => 'ml',  'type' => 'volume', 'base_ratio' => 1.0],
            ['name' => 'L',   'type' => 'volume', 'base_ratio' => 1000.0],
            ['name' => '個',  'type' => 'count',  'base_ratio' => 1.0],
            ['name' => 'パック', 'type' => 'count', 'base_ratio' => 1.0],
        ];

        foreach ($units as $unit) {
            Unit::updateOrCreate(
                ['name' => $unit['name']],
                [
                    'type' => $unit['type'],
                    'base_ratio' => $unit['base_ratio'],
                ]
            );
        }
    }
}
