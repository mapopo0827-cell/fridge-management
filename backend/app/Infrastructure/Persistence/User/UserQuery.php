<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\User;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * ユーザーのクエリ
 */
final class UserQuery extends BaseQuery
{
    /**
     * ユーザー一覧をページネーション付きで取得する。
     *
     * @param int $page ページ番号
     * @param int $perPage 1ページあたりの件数
     * @return array{items: User[], paginator: LengthAwarePaginator} ユーザー一覧
     */
    public function paginate(int $page, int $perPage): array
    {
        $paginator = User::query()
            ->with(['roles:id,name'])
            ->orderBy('created_at', 'desc')
            ->paginate(perPage: $perPage, page: $page);

        return [
            'items' => $paginator->items(),
            'paginator' => $paginator,
        ];
    }
}
