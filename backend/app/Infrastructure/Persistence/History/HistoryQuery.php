<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\History;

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
     * @param int $page ページ番号
     * @param int $perPage 1ページあたりの件数
     * @return array{items: InventoryHistory[], paginator: LengthAwarePaginator} 在庫履歴一覧
     */
    public function paginate(string $inventoryId, int $page, int $perPage): array
    {
        $paginator = InventoryHistory::query()
            ->where('inventory_id', $inventoryId)
            ->orderBy('created_at', 'desc')
            ->paginate(perPage: $perPage, page: $page);

        return [
            'items' => $paginator->items(),
            'paginator' => $paginator,
        ];
    }
}
