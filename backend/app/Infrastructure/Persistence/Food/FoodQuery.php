<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Food;

use App\Data\ListQuery;
use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\Food;

/**
 * 食材のクエリ
 */
final class FoodQuery extends BaseQuery
{
    public function findById(string $foodId, string $userId): ?Food
    {
        return Food::query()
            ->with('categoryMaster')
            ->where('id', $foodId)
            ->where('user_id', $userId)
            ->first();
    }

    public function existsById(string $foodId, string $userId): bool
    {
        return Food::query()
            ->where('id', $foodId)
            ->where('user_id', $userId)
            ->exists();
    }

    public function list(ListQuery $query, string $userId): array
    {
        $builder = Food::query()
            ->with('categoryMaster')
            ->where('user_id', $userId);

        $builder = $this->applySearch(
            query: $builder,
            q: $query->q,
            columns: ['name'],
        );

        $builder = $this->applySort(
            query: $builder,
            sortColumn: $query->sort,
            order: $query->order,
        );

        $paginator = $this->applyPagination(
            query: $builder,
            perPage: $query->perPage,
            page: $query->page,
        );

        return [
            'items' => $paginator->items(),
            'paginator' => $paginator,
        ];
    }
}
