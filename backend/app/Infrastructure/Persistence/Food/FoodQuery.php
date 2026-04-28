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
    public function findById(string $foodId): ?Food
    {
        return Food::query()
            ->with('categoryMaster')
            ->find($foodId);
    }

    /**
     * 食材一覧をページネーション付きで取得する。
     *
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: Food[], paginator: LengthAwarePaginator} 食材一覧
     */
    public function list(ListQuery $query): array
    {
        $builder = Food::query()->with('categoryMaster');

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
