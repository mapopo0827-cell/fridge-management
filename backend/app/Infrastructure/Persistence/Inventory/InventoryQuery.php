<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Inventory;

use App\Data\ListQuery;
use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Infrastructure\Persistence\Query\LikeMatchType;
use App\Models\Inventory;
use App\Models\User;

/**
 * 在庫のクエリ
 */
final class InventoryQuery extends BaseQuery
{
    /**
     * ユーザーの在庫一覧をページネーション付きで取得する。
     *
     * @param User $user ユーザー
     * @param ListQuery $query 一覧取得クエリ
     * @param array<string, mixed> $filters フィルタ条件
     * @return array{items: Inventory[], paginator: \Illuminate\Contracts\Pagination\LengthAwarePaginator} 在庫一覧
     */
    public function list(User $user, ListQuery $query, array $filters = []): array
    {
        $builder = Inventory::query()
            ->with(['food', 'container', 'unit'])
            ->where('user_id', $user->id);

        if (!empty($filters['containerId'])) {
            $builder->where('container_id', $filters['containerId']);
        }

        if (!empty($filters['foodId'])) {
            $builder->where('food_id', $filters['foodId']);
        }

        if (!empty($filters['expiredBefore'])) {
            $builder->where('expired_at', '<=', $filters['expiredBefore']);
        }

        // リレーション先の名前でクロステーブル検索
        if ($query->q !== null && trim($query->q) !== '') {
            $escaped = $this->escapeLike($query->q);
            $pattern = LikeMatchType::PARTIAL->toPattern($escaped);
            $builder->where(function ($sub) use ($pattern) {
                $sub->whereHas('food', fn($f) => $f->where('name', 'like', $pattern))
                    ->orWhereHas('container', fn($c) => $c->where('name', 'like', $pattern));
            });
        }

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
