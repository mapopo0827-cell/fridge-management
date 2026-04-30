<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Category>
 */
class CategoryFactory extends Factory
{
    protected $model = Category::class;

    public function definition(): array
    {
        $categories = [
            '肉類',
            '魚介類',
            '野菜',
            '乳製品',
            '卵',
            '大豆製品',
            '穀物',
            '調味料',
        ];

        return [
            'name' => $this->faker->randomElement($categories),
        ];
    }
}
