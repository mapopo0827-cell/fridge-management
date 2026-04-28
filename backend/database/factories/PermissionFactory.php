<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Permission;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Permission>
 */
class PermissionFactory extends Factory
{
    protected $model = Permission::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->randomElement([
                'inventory.view',
                'inventory.create',
                'inventory.update',
                'inventory.delete',
                'user.view',
                'user.create',
                'user.update',
                'user.delete',
            ]),
        ];
    }
}
