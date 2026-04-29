<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\History;

use App\Data\ListQuery;
use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\InventoryHistory;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * 在庫履歴のクエリ
 */
final class HistoryQuery extends BaseQuery
{
    /**
     * 在庫IDで履歴をページネーション付きで取得する。
     *
     * @param string $inventoryId 在庫ID
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: InventoryHistory[], paginator: LengthAwarePaginator} 在庫履歴一覧
     */
    public function list(string $inventoryId, ListQuery $query): array
    {
        $builder = InventoryHistory::query()
            ->where('inventory_id', $inventoryId);

        if ($query->q !== null && trim($query->q) !== '') {
            $escaped = $this->escapeLike($query->q);
            $pattern = "%{$escaped}%";

            $builder->where(function ($sub) use ($pattern) {
                $sub->where('event_type', 'ILIKE', $pattern)
                    ->orWhereRaw('CAST(payload AS TEXT) ILIKE ?', [$pattern]);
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
