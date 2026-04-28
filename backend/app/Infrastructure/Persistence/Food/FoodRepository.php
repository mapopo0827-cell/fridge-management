<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Food;

use App\Models\Food;
use App\Infrastructure\Persistence\Repository\BaseRepository;

/**
 * 食材のリポジトリ
 */
final class FoodRepository extends BaseRepository
{
    /**
     * @return class-string<Food>
     */
    protected function modelClass(): string
    {
        return Food::class;
    }
}
