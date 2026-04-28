<?php

declare(strict_types=1);

namespace App\Data;

use App\__Generated__\Enums\SortOrder;

/**
 * 一覧取得クエリDTO
 */
final class ListQuery extends BaseData
{
    /**
     * @param int $page ページ番号
     * @param int $perPage 1ページあたりの件数
     * @param ?string $q 検索文字列
     * @param ?string $sort ソートカラム
     * @param SortOrder $order ソート方向
     */
    public function __construct(
        public int $page,
        public int $perPage,
        public ?string $q = null,
        public ?string $sort = null,
        public SortOrder $order = SortOrder::DESC,
    ) {}
}
