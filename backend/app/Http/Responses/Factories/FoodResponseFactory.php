<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Responses\Food\FoodResponse;
use App\__Generated__\Responses\Page\PageInfo;
use App\Models\Food;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * 食材レスポンスを生成する
 */
class FoodResponseFactory
{
    /**
     * 食材レスポンスを作成する。
     *
     * @param Food $food 食材
     * @return FoodResponse 食材レスポンス
     */
    public function fromFood(Food $food): FoodResponse
    {
        $food->loadMissing('categoryMaster');

        return new FoodResponse(
            id: (string) $food->id,
            name: $food->name,
            categoryId: $food->category_id ? (string) $food->category_id : null,
            createdAt: $food->created_at->toIso8601String(),
            updatedAt: $food->updated_at->toIso8601String(),
            categoryName: $food->categoryMaster?->name,
        );
    }

    /**
     * 食材一覧レスポンスを作成する。
     *
     * @param array{items: Food[], paginator: LengthAwarePaginator} $result クエリ結果
     * @return array{items: FoodResponse[], pageInfo: PageInfo} 食材一覧レスポンス
     */
    public function fromList(array $result): array
    {
        return [
            'items' => array_map(
                fn(Food $food) => $this->fromFood(food: $food),
                $result['items'],
            ),
            'pageInfo' => PageInfoFactory::fromPaginator(paginator: $result['paginator']),
        ];
    }
}
