<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Enums\EventType;
use App\__Generated__\Responses\Inventory\InventoryHistoryResponse;
use App\__Generated__\Responses\Page\PageInfo;
use App\Models\InventoryHistory;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * 在庫履歴レスポンスを生成する
 */
class HistoryResponseFactory
{
    /**
     * 在庫履歴レスポンスを作成する。
     *
     * @param InventoryHistory $history 在庫履歴
     * @return InventoryHistoryResponse 在庫履歴レスポンス
     */
    public function fromHistory(InventoryHistory $history): InventoryHistoryResponse
    {
        return new InventoryHistoryResponse(
            id: (string) $history->id,
            inventoryId: (string) $history->inventory_id,
            eventType: EventType::from($history->event_type),
            payload: $history->payload,
            operatedBy: (string) $history->operated_by,
            createdAt: $history->created_at->toIso8601String(),
        );
    }

    /**
     * 在庫履歴一覧レスポンスを作成する。
     *
     * @param array{items: InventoryHistory[], paginator: LengthAwarePaginator} $result クエリ結果
     * @return array{items: InventoryHistoryResponse[], pageInfo: PageInfo} 在庫履歴一覧レスポンス
     */
    public function fromList(array $result): array
    {
        return [
            'items' => array_map(
                fn(InventoryHistory $history) => $this->fromHistory(history: $history),
                $result['items'],
            ),
            'pageInfo' => PageInfoFactory::fromPaginator(paginator: $result['paginator']),
        ];
    }
}
