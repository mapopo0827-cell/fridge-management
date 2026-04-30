<?php

declare(strict_types=1);

namespace App\Application\Food;

use App\Application\BaseService;
use App\Data\ListQuery;
use App\Exceptions\DomainException;
use App\Infrastructure\Persistence\Category\CategoryQuery;
use App\Infrastructure\Persistence\Container\ContainerQuery;
use App\Infrastructure\Persistence\Food\FoodRepository;
use App\Infrastructure\Persistence\Food\FoodQuery;
use App\Models\Food;
use App\Models\User;

final class FoodService extends BaseService
{
    public function __construct(
        private readonly FoodQuery $query,
        private readonly FoodRepository $repository,
        private readonly CategoryQuery $categoryQuery,
        private readonly ContainerQuery $containerQuery,
    ) {}

    /**
     * 食材一覧を取得する
     */
    public function list(User $user, ListQuery $query): array
    {
        return $this->query->list(
            query: $query,
            userId: $user->id,
        );
    }

    /**
     * 食材を新規登録する
     */
    public function store(array $input, User $user): Food
    {
        return $this->transaction(function () use ($input, $user): Food {
            $category = $this->categoryQuery->findById($input['categoryId']);
            $container = $this->containerQuery->findById(
                containerId: $input['containerId'],
                user: $user,
            );

            if ($container === null) {
                throw new DomainException('保管場所が見つかりません', 'CONTAINER_NOT_FOUND');
            }

            return $this->repository->createForUser(
                attributes: [
                    'name' => $input['name'],
                    'category_id' => $category->id,
                ],
                userId: $user->id,
            );
        });
    }

    /**
     * 食材を更新する
     */
    public function update(string $foodId, array $input, User $user): Food
    {
        return $this->transaction(function () use ($foodId, $input, $user): Food {
            $exists = $this->query->existsById($foodId, $user->id);
            if (!$exists) {
                throw new DomainException('食材が見つかりません', 'FOOD_NOT_FOUND');
            }

            $category = $this->categoryQuery->findById($input['categoryId']);

            return $this->repository->updateById(
                id: $foodId,
                attributes: [
                    'name' => $input['name'],
                    'category_id' => $category?->id,
                ],
                userId: $user->id,
            );
        });
    }

    /**
     * 食材を削除する
     */
    public function delete(string $foodId, User $user): void
    {
        $this->transaction(function () use ($foodId, $user): void {
            $food = $this->query->findById($foodId, $user->id);
            if ($food === null) {
                throw new DomainException('食材が見つかりません', 'FOOD_NOT_FOUND');
            }

            if ($food->inventories()->where('user_id', $user->id)->exists()) {
                throw new DomainException('在庫で使用中の食材は削除できません');
            }

            $this->repository->deleteById(
                id: $foodId,
                userId: $user->id,
            );
        });
    }
}
