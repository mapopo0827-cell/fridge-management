<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Query;

use App\__Generated__\Enums\SortOrder;
use App\Infrastructure\Persistence\Query\LikeMatchType;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use InvalidArgumentException;

trait QueryBuilderTrait
{
    protected function applySearch(
        Builder $query,
        ?string $q,
        array $columns,
        LikeMatchType $type = LikeMatchType::PARTIAL,
    ): Builder {
        if ($q === null || trim($q) === '') {
            return $query;
        }

        $this->validateColumns($columns);

        $escaped = $this->escapeLike($q);
        $pattern = $type->toPattern($escaped);

        return $query->where(function (Builder $sub) use ($columns, $pattern) {
            foreach ($columns as $column) {
                // PostgreSQLならILIKE
                $sub->orWhere($column, 'ILIKE', $pattern);
            }
        });
    }

    protected function applySort(
        Builder $query,
        ?string $sortColumn,
        SortOrder $order,
        string $default = 'created_at',
    ): Builder {
        $hasValidSort = $sortColumn !== null;
        $column = $sortColumn ?? $default;

        $normalizedOrder = $order->value;

        if (!$hasValidSort) {
            $normalizedOrder = 'desc';
        }

        return $query->orderBy($column, $normalizedOrder);
    }

    protected function applyPagination(
        Builder $query,
        int $perPage,
        int $page,
    ): LengthAwarePaginator {
        return $query->paginate(
            perPage: $perPage,
            page: $page
        );
    }

    protected function escapeLike(string $value): string
    {
        return str_replace(
            ['\\', '%', '_'],
            ['\\\\', '\\%', '\\_'],
            $value
        );
    }

    /**
     * カラムの安全性チェック
     */
    private function validateColumns(array $columns): void
    {
        foreach ($columns as $column) {
            if (!preg_match('/^[a-zA-Z0-9_.]+$/', $column)) {
                throw new InvalidArgumentException("Invalid column: {$column}");
            }
        }
    }
}
