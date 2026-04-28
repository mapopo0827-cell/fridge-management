<?php

declare(strict_types=1);

namespace App\Application\Food;

use App\Application\BaseService;
use App\Data\ListQuery;
use App\Exceptions\DomainException;
use App\Infrastructure\Persistence\Category\CategoryQuery;
use App\Infrastructure\Persistence\Food\FoodRepository;
use App\Infrastructure\Persistence\Food\FoodQuery;
use App\Models\Food;

/**
 * 食材のサービス
 */
final class FoodService extends BaseService
{
    /**
     * コンストラクタ
     *
     * @param FoodQuery $query 食材のクエリ
     * @param FoodRepository $repository 食材のリポジトリ
     * @param CategoryRepository $categoryRepository カテゴリのリポジトリ
     */
    public function __construct(
        private readonly FoodQuery $query,
        private readonly FoodRepository $repository,
        private readonly CategoryQuery $categoryQuery,
    ) {}

    /**
     * 食材一覧を取得する
     *
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: array, paginator: \Illuminate\Contracts\Pagination\LengthAwarePaginator} 食材一覧
     */
    public function list(ListQuery $query): array
    {
        return $this->query->list(
            query: $query,
        );
    }

    /**
     * 食材を新規登録する
     *
     * @param array<string, mixed> $input 入力値
     * @return Food 食材
     */
    public function store(array $input): Food
    {
        return $this->transaction(function () use ($input): Food {
            $category = $this->categoryQuery->findById($input['categoryId']);

            return $this->repository->create([
                'name' => $input['name'],
                'category_id' => $category?->id,
            ]);
        });
    }

    /**
     * 食材を更新する
     *
     * @param Food $food 更新対象の食材
     * @param array<string, mixed> $input 入力値
     * @return Food 食材
     */
    public function update(Food $food, array $input): Food
    {
        return $this->transaction(function () use ($food, $input): Food {
            $category = $this->categoryQuery->findById($input['categoryId']);

            return $this->repository->update(
                model: $food,
                attributes: [
                    'name' => $input['name'],
                    'category_id' => $category?->id,
                ],
            );
        });
    }

    /**
     * 食材を削除する
     *
     * @param Food $food 削除対象の食材
     * @throws DomainException 在庫で使用中の場合
     */
    public function delete(Food $food): void
    {
        $this->transaction(function () use ($food): void {
            if ($food->inventories()->exists()) {
                throw new DomainException('在庫で使用中の食材は削除できません');
            }

            $this->repository->delete(model: $food);
        });
    }
}
