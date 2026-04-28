<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Food;
use Illuminate\Database\Seeder;

class FoodSeeder extends Seeder
{
    public function run(): void
    {
        $categories = Category::query()->pluck('id', 'name');

        $foods = [
            ['name' => '鶏もも肉', 'categoryName' => '肉類'],
            ['name' => '豚バラ肉', 'categoryName' => '肉類'],
            ['name' => '牛切り落とし', 'categoryName' => '肉類'],
            ['name' => 'サーモン', 'categoryName' => '魚介類'],
            ['name' => 'エビ', 'categoryName' => '魚介類'],
            ['name' => 'キャベツ', 'categoryName' => '野菜'],
            ['name' => 'にんじん', 'categoryName' => '野菜'],
            ['name' => 'たまねぎ', 'categoryName' => '野菜'],
            ['name' => '牛乳', 'categoryName' => '乳製品'],
            ['name' => 'ヨーグルト', 'categoryName' => '乳製品'],
            ['name' => '卵', 'categoryName' => '卵'],
            ['name' => '豆腐', 'categoryName' => '大豆製品'],
            ['name' => 'ご飯', 'categoryName' => '穀物'],
            ['name' => 'パン', 'categoryName' => '穀物'],
            ['name' => 'バター', 'categoryName' => '調味料'],
        ];

        foreach ($foods as $food) {
            Food::factory()->create([
                'name' => $food['name'],
                'category_id' => $categories[$food['categoryName']] ?? null,
            ]);
        }
    }
}
