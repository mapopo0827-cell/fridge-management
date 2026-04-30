<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Container;

use App\Data\ListQuery;
use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\Container;
use App\Models\User;

final class ContainerQuery extends BaseQuery
{
    public function findById(string $containerId, User $user): ?Container
    {
        return Container::query()
            ->where('id', $containerId)
            ->where('user_id', $user->id)
            ->first();
    }

    public function findDefaultByUser(User $user): ?Container
    {
        return Container::query()
            ->where('user_id', $user->id)
            ->orderBy('created_at')
            ->first();
    }

    /**
     * 保管場所一覧をページネーション付きで取得する。
     *
     * @param User $user ユーザー
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: Container[], paginator: \Illuminate\Contracts\Pagination\LengthAwarePaginator} 保管場所一覧
     */
    public function list(User $user, ListQuery $query): array
    {
        $builder = Container::query()
            ->where('user_id', $user->id);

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
