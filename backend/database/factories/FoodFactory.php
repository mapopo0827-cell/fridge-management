<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Category;
use App\Models\Food;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Food>
 */
class FoodFactory extends Factory
{
    protected $model = Food::class;

    public function definition(): array
    {
        $names = [
            '鶏もも肉',
            '豚バラ肉',
            '牛切り落とし',
            'サーモン',
            'エビ',
            'キャベツ',
            'にんじん',
            'たまねぎ',
            '牛乳',
            'ヨーグルト',
            '卵',
            '豆腐',
            'ご飯',
            'パン',
            'バター',
        ];

        $categoryId = Category::query()->inRandomOrder()->value('id');

        return [
            'name' => fake()->randomElement($names),
            'category_id' => $categoryId ?? Category::factory(),
        ];
    }
}
