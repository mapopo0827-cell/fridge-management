<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Responses\Page\PageInfo;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * ページネーション情報を生成する
 */
final class PageInfoFactory
{
    /**
     * LengthAwarePaginator から PageInfo を生成する。
     *
     * @param LengthAwarePaginator $paginator ページネーター
     * @return PageInfo ページネーション情報
     */
    public static function fromPaginator(LengthAwarePaginator $paginator): PageInfo
    {
        return new PageInfo(
            currentPage: $paginator->currentPage(),
            perPage: $paginator->perPage(),
            totalItems: $paginator->total(),
            totalPages: $paginator->lastPage(),
        );
    }
}
