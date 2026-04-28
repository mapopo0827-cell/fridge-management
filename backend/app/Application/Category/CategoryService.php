<?php

declare(strict_types=1);

namespace App\Application\Category;

use App\Application\BaseService;
use App\Data\ListQuery;
use App\Exceptions\DomainException;
use App\Infrastructure\Persistence\Category\CategoryRepository;
use App\Infrastructure\Persistence\Category\CategoryQuery;
use App\Models\Category;

/**
 * カテゴリのサービス
 */
final class CategoryService extends BaseService
{
    /**
     * コンストラクタ
     *
     * @param CategoryQuery $query カテゴリのクエリ
     * @param CategoryRepository $repository カテゴリのリポジトリ
     */
    public function __construct(
        private readonly CategoryQuery $query,
        private readonly CategoryRepository $repository,
    ) {}

    /**
     * カテゴリ一覧を取得する
     *
     * @param ListQuery $query 一覧取得クエリ
     * @return array{items: array, paginator: \Illuminate\Contracts\Pagination\LengthAwarePaginator} カテゴリ一覧
     */
    public function list(ListQuery $query): array
    {
        return $this->query->list(
            query: $query,
        );
    }

    /**
     * カテゴリを新規登録する
     *
     * @param array<string, mixed> $input 入力値
     * @return Category カテゴリ
     */
    public function store(array $input): Category
    {
        return $this->transaction(function () use ($input): Category {
            return $this->repository->create([
                'name' => $input['name'],
            ]);
        });
    }

    /**
     * カテゴリを更新する
     *
     * @param Category $category 更新対象のカテゴリ
     * @param array<string, mixed> $input 入力値
     * @return Category カテゴリ
     */
    public function update(Category $category, array $input): Category
    {
        return $this->transaction(function () use ($category, $input): Category {
            return $this->repository->update(
                model: $category,
                attributes: array_filter([
                    'name' => $input['name'] ?? null,
                ], fn($v) => $v !== null),
            );
        });
    }

    /**
     * カテゴリを削除する
     *
     * @param Category $category 削除対象のカテゴリ
     * @throws DomainException 食材で使用中の場合
     */
    public function delete(Category $category): void
    {
        $this->transaction(function () use ($category): void {
            if ($category->foods()->exists()) {
                throw new DomainException('食材で使用中のカテゴリは削除できません');
            }

            $this->repository->delete(model: $category);
        });
    }
}
