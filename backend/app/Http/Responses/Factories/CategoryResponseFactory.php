<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Responses\Category\CategoryResponse;
use App\__Generated__\Responses\Page\PageInfo;
use App\Models\Category;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * カテゴリレスポンスを生成する
 */
class CategoryResponseFactory
{
    /**
     * カテゴリレスポンスを作成する。
     *
     * @param Category $category カテゴリ
     * @return CategoryResponse カテゴリレスポンス
     */
    public function fromCategory(Category $category): CategoryResponse
    {
        return new CategoryResponse(
            id: (string) $category->id,
            name: $category->name,
            createdAt: $category->created_at->toIso8601String(),
            updatedAt: $category->updated_at->toIso8601String(),
        );
    }

    /**
     * カテゴリ一覧レスポンスを作成する。
     *
     * @param array{items: Category[], paginator: LengthAwarePaginator} $result クエリ結果
     * @return array{items: CategoryResponse[], pageInfo: PageInfo} カテゴリ一覧レスポンス
     */
    public function fromList(array $result): array
    {
        return [
            'items' => array_map(
                fn(Category $category) => $this->fromCategory(category: $category),
                $result['items'],
            ),
            'pageInfo' => PageInfoFactory::fromPaginator(paginator: $result['paginator']),
        ];
    }
}
