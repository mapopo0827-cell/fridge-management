<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Category;

use App\Models\Category;
use App\Infrastructure\Persistence\Repository\BaseRepository;

/**
 * カテゴリのリポジトリ
 */
final class CategoryRepository extends BaseRepository
{
    /**
     * @return class-string<Category>
     */
    protected function modelClass(): string
    {
        return Category::class;
    }
}
