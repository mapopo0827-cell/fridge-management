<?php

declare(strict_types=1);

namespace App\Application\Container;

use App\Application\BaseService;
use App\Data\ListQuery;
use App\Exceptions\DomainException;
use App\Infrastructure\Persistence\Container\ContainerRepository;
use App\Infrastructure\Persistence\Container\ContainerQuery;
use App\Models\Container;
use App\Models\User;

/**
 * 保管場所のサービス
 */
final class ContainerService extends BaseService
{
    /**
     * コンストラクタ
     *
     * @param ContainerQuery $query 保管場所のクエリ
     * @param ContainerRepository $repository 保管場所のリポジトリ
     */
    public function __construct(
        private readonly ContainerQuery $query,
        private readonly ContainerRepository $repository,
    ) {}

    /**
     * 保管場所一覧を取得する
     *
     * @param User $user ログインユーザー
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: array, paginator: \Illuminate\Contracts\Pagination\LengthAwarePaginator} 保管場所一覧
     */
    public function list(User $user, ListQuery $query): array
    {
        return $this->query->list(
            user: $user,
            query: $query,
        );
    }

    /**
     * 保管場所を新規登録する
     *
     * @param User $user ログインユーザー
     * @param array<string, mixed> $input 入力値
     * @return Container 保管場所
     */
    public function store(User $user, array $input): Container
    {
        return $this->transaction(function () use ($user, $input): Container {
            return $this->repository->create([
                'user_id' => $user->id,
                'name' => $input['name'],
                'type' => $input['type'],
            ]);
        });
    }

    /**
     * 保管場所を更新する
     *
     * @param Container $container 更新対象の保管場所
     * @param array<string, mixed> $input 入力値
     * @return Container 保管場所
     */
    public function update(Container $container, array $input): Container
    {
        return $this->transaction(function () use ($container, $input): Container {
            return $this->repository->update(
                model: $container,
                attributes: array_filter([
                    'name' => $input['name'] ?? null,
                    'type' => $input['type'] ?? null,
                ], fn($v) => $v !== null),
            );
        });
    }

    /**
     * 保管場所を削除する
     *
     * @param Container $container 削除対象の保管場所
     * @throws DomainException 在庫が存在する場合
     */
    public function delete(Container $container): void
    {
        $this->transaction(function () use ($container): void {
            if ($container->inventories()->exists()) {
                throw new DomainException('在庫が存在する保管場所は削除できません');
            }

            $this->repository->delete(model: $container);
        });
    }
}
