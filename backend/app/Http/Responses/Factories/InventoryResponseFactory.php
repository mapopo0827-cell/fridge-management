<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Responses\Inventory\InventoryResponse;
use App\__Generated__\Responses\Page\PageInfo;
use App\Models\Inventory;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * 在庫レスポンスを生成する
 */
class InventoryResponseFactory
{
    /**
     * コンストラクタ
     *
     * @param FoodResponseFactory $foodFactory 食材レスポンスファクトリ
     * @param ContainerResponseFactory $containerFactory 保管場所レスポンスファクトリ
     */
    public function __construct(
        private readonly FoodResponseFactory $foodFactory,
        private readonly ContainerResponseFactory $containerFactory,
    ) {}

    /**
     * 在庫レスポンスを作成する。
     *
     * @param Inventory $inventory 在庫
     * @return InventoryResponse 在庫レスポンス
     */
    public function fromInventory(Inventory $inventory): InventoryResponse
    {
        $inventory->loadMissing(['food', 'container']);

        return new InventoryResponse(
            id: (string) $inventory->id,
            userId: (string) $inventory->user_id,
            foodId: (string) $inventory->food_id,
            containerId: (string) $inventory->container_id,
            unitId: (string) $inventory->unit_id,
            quantity: $inventory->quantity,
            createdAt: $inventory->created_at->toIso8601String(),
            updatedAt: $inventory->updated_at->toIso8601String(),
            expiredAt: $inventory->expired_at?->format('Y-m-d'),
            lotNo: $inventory->lot_no,
            food: $inventory->food
                ? $this->foodFactory->fromFood(food: $inventory->food)
                : null,
            container: $inventory->container
                ? $this->containerFactory->fromContainer(container: $inventory->container)
                : null,
        );
    }

    /**
     * 在庫一覧レスポンスを作成する。
     *
     * @param array{items: Inventory[], paginator: LengthAwarePaginator} $result クエリ結果
     * @return array{items: InventoryResponse[], pageInfo: PageInfo} 在庫一覧レスポンス
     */
    public function fromList(array $result): array
    {
        return [
            'items' => array_map(
                fn(Inventory $inventory) => $this->fromInventory(inventory: $inventory),
                $result['items'],
            ),
            'pageInfo' => PageInfoFactory::fromPaginator(paginator: $result['paginator']),
        ];
    }
}
