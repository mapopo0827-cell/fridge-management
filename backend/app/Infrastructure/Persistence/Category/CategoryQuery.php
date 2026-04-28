<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Category;

use App\Data\ListQuery;
use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\Category;

/**
 * カテゴリのクエリ
 */
final class CategoryQuery extends BaseQuery
{
    /**
     * カテゴリ一覧をページネーション付きで取得する。
     *
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: Category[], paginator: LengthAwarePaginator} カテゴリ一覧
     */
    public function list(ListQuery $query): array
    {
        $builder = Category::query();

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

    public function findById(string $registrationId): ?Category
    {
        return Category::query()->find($registrationId);
    }
}
