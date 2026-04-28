<?php

declare(strict_types=1);

namespace App\Http\Controllers\History;

use App\Http\Controllers\BaseController;
use App\Http\Requests\History\HistoryIndexRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\HistoryResponseFactory;
use App\Infrastructure\Persistence\History\HistoryQuery;
use App\Models\Inventory;
use Illuminate\Http\JsonResponse;

/**
 * 在庫履歴のコントローラー
 */
final class HistoryController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param HistoryQuery $query 在庫履歴のクエリ
     * @param HistoryResponseFactory $factory 在庫履歴レスポンスファクトリ
     */
    public function __construct(
        private readonly HistoryQuery $query,
        private readonly HistoryResponseFactory $factory,
    ) {}

    /**
     * 在庫履歴一覧を取得する。
     *
     * @param HistoryIndexRequest $request HTTPリクエスト
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function index(HistoryIndexRequest $request, Inventory $inventory): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromList(
                result: $this->query->paginate(
                    inventoryId: $inventory->id,
                    page: $request->page(),
                    perPage: $request->perPage(),
                ),
            ),
        );
    }
}
