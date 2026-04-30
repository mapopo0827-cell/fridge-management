<?php

declare(strict_types=1);

namespace App\Application\Inventory;

use App\Application\BaseService;
use App\__Generated__\Enums\EventType;
use App\Data\ListQuery;
use App\Exceptions\DomainException;
use App\Infrastructure\Persistence\Container\ContainerQuery;
use App\Infrastructure\Persistence\Food\FoodQuery;
use App\Infrastructure\Persistence\Inventory\InventoryRepository;
use App\Infrastructure\Persistence\Inventory\InventoryQuery;
use App\Models\Inventory;
use App\Models\User;

/**
 * 在庫のサービス
 */
final class InventoryService extends BaseService
{
    /**
     * コンストラクタ
     *
     * @param InventoryQuery $query 在庫のクエリ
     * @param InventoryRepository $repository 在庫のリポジトリ
     * @param InventoryGuard $guard 在庫のガード
     */
    public function __construct(
        private readonly InventoryQuery $query,
        private readonly InventoryRepository $repository,
        private readonly InventoryGuard $guard,
        private readonly FoodQuery $foodQuery,
        private readonly ContainerQuery $containerQuery,
    ) {}

    /**
     * 在庫一覧を取得する
     *
     * @param User $user ログインユーザー
     * @param ListQuery $query 一覧取得クエリ
     * @param array<string, mixed> $filters フィルタ条件
     * @return array{items: array, paginator: \Illuminate\Contracts\Pagination\LengthAwarePaginator} 在庫一覧
     */
    public function list(User $user, ListQuery $query, array $filters = []): array
    {
        return $this->query->list(
            user: $user,
            query: $query,
            filters: $filters,
        );
    }

    /**
     * 在庫詳細を取得する
     *
     * @param Inventory $inventory 在庫
     * @return Inventory 在庫（リレーション付き）
     */
    public function detail(Inventory $inventory): Inventory
    {
        return $inventory->load(['food', 'container']);
    }

    /**
     * 在庫を新規登録する
     *
     * @param User $user ログインユーザー
     * @param string $foodId 食材ID
     * @return Inventory 在庫
     */
    public function store(User $user, string $foodId): Inventory
    {
        return $this->transaction(function () use ($user, $foodId): Inventory {
            $food = $this->foodQuery->findById($foodId, $user->id);
            if ($food === null) {
                throw new DomainException('食材が見つかりません', 'FOOD_NOT_FOUND');
            }

            $container = $this->containerQuery->findDefaultByUser($user);
            if ($container === null) {
                throw new DomainException('在庫を追加する前に保管場所を登録してください', 'CONTAINER_NOT_FOUND');
            }

            $inventory = $this->repository->create([
                'user_id' => $user->id,
                'food_id' => $food->id,
                'container_id' => $container->id,
                'quantity' => 1,
                'expired_at' => null,
            ]);

            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::CREATED,
                user: $user,
                payload: [
                    'after' => [
                        'quantity' => $inventory->quantity,
                        'containerId' => $inventory->container_id,
                        'foodId' => $inventory->food_id,
                    ],
                ],
            );

            return $inventory->load(['food', 'container']);
        });
    }

    /**
     * 在庫を削除する
     *
     * @param Inventory $inventory 削除対象の在庫
     * @param User $user 操作ユーザー
     */
    public function delete(Inventory $inventory, User $user): void
    {
        $this->transaction(function () use ($inventory, $user): void {
            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::DELETED,
                user: $user,
                payload: [
                    'before' => [
                        'quantity' => $inventory->quantity,
                        'containerId' => $inventory->container_id,
                    ],
                ],
            );

            $this->repository->delete(model: $inventory);
        });
    }

    /**
     * 在庫を消費する
     *
     * @param Inventory $inventory 在庫
     * @param int $quantity 消費数量
     * @param User $user 操作ユーザー
     * @return Inventory 在庫
     */
    public function consume(Inventory $inventory, int $quantity, User $user): Inventory
    {
        return $this->transaction(function () use ($inventory, $quantity, $user): Inventory {
            $this->guard->assertCanConsume(
                inventory: $inventory,
                quantity: $quantity,
            );

            $beforeQuantity = $inventory->quantity;
            $inventory = $this->repository->update(
                model: $inventory,
                attributes: [
                    'quantity' => $beforeQuantity - $quantity,
                ],
            );

            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::CONSUMED,
                user: $user,
                payload: [
                    'before' => ['quantity' => $beforeQuantity],
                    'after' => ['quantity' => $inventory->quantity],
                ],
            );

            return $inventory->load(['food', 'container']);
        });
    }

    /**
     * 在庫を移動する
     *
     * @param Inventory $inventory 在庫
     * @param string $containerId 移動先の保管場所ID
     * @param User $user 操作ユーザー
     * @return Inventory 在庫
     */
    public function move(Inventory $inventory, string $containerId, User $user): Inventory
    {
        return $this->transaction(function () use ($inventory, $containerId, $user): Inventory {
            $beforeContainerId = $inventory->container_id;
            $inventory = $this->repository->update(
                model: $inventory,
                attributes: [
                    'container_id' => $containerId,
                ],
            );

            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::MOVED,
                user: $user,
                payload: [
                    'before' => ['containerId' => $beforeContainerId],
                    'after' => ['containerId' => $containerId],
                ],
            );

            return $inventory->load(['food', 'container']);
        });
    }

    /**
     * 在庫を期限切れ処理する
     *
     * @param Inventory $inventory 在庫
     * @param User $user 操作ユーザー
     * @return Inventory 在庫
     */
    public function expire(Inventory $inventory, User $user): Inventory
    {
        return $this->transaction(function () use ($inventory, $user): Inventory {
            $this->guard->assertCanExpire(inventory: $inventory);

            $beforeQuantity = $inventory->quantity;
            $inventory = $this->repository->update(
                model: $inventory,
                attributes: [
                    'quantity' => 0,
                ],
            );

            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::EXPIRED,
                user: $user,
                payload: [
                    'before' => ['quantity' => $beforeQuantity],
                    'after' => ['quantity' => 0],
                ],
            );

            return $inventory->load(['food', 'container']);
        });
    }

    /**
     * 在庫を編集する
     *
     * @param Inventory $inventory 在庫
     * @param string $containerId 保管場所ID
     * @param int $quantity 数量
     * @param string|null $expiredAt 消費期限
     * @param User $user 操作ユーザー
     * @return Inventory 在庫
     */
    public function update(Inventory $inventory, string $containerId, int $quantity, ?string $expiredAt, User $user): Inventory
    {
        return $this->transaction(function () use ($inventory, $containerId, $quantity, $expiredAt, $user): Inventory {
            if ($quantity < 0) {
                throw new DomainException('数量は0以上で指定してください', 'INVALID_QUANTITY');
            }

            $container = $this->containerQuery->findById($containerId, $user);
            if ($container === null) {
                throw new DomainException('指定された保管場所が見つかりません', 'CONTAINER_NOT_FOUND');
            }

            $before = [
                'containerId' => $inventory->container_id,
                'quantity' => $inventory->quantity,
                'expiredAt' => $inventory->expired_at,
            ];

            $inventory = $this->repository->update(
                model: $inventory,
                attributes: [
                    'container_id' => $containerId,
                    'quantity' => $quantity,
                    'expired_at' => $expiredAt,
                ],
            );

            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::UPDATED,
                user: $user,
                payload: [
                    'before' => $before,
                    'after' => [
                        'containerId' => $inventory->container_id,
                        'quantity' => $inventory->quantity,
                        'expiredAt' => $inventory->expired_at,
                    ],
                ],
            );

            return $inventory->load(['food', 'container']);
        });
    }

    /**
     * 在庫を廃棄する
     *
     * @param Inventory $inventory 在庫
     * @param User $user 操作ユーザー
     * @return Inventory 在庫
     */
    public function discard(Inventory $inventory, User $user): Inventory
    {
        return $this->transaction(function () use ($inventory, $user): Inventory {
            $this->guard->assertCanDiscard(inventory: $inventory);

            $beforeQuantity = $inventory->quantity;
            $inventory = $this->repository->update(
                model: $inventory,
                attributes: [
                    'quantity' => 0,
                ],
            );

            $this->repository->createHistory(
                inventory: $inventory,
                eventType: EventType::DISCARDED,
                user: $user,
                payload: [
                    'before' => ['quantity' => $beforeQuantity],
                    'after' => ['quantity' => 0],
                ],
            );

            return $inventory->load(['food', 'container']);
        });
    }
}
