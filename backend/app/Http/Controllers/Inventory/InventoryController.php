<?php

declare(strict_types=1);

namespace App\Http\Controllers\Inventory;

use App\Application\Inventory\InventoryService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\Inventory\InventoryIndexRequest;
use App\Http\Requests\Inventory\InventoryStoreRequest;
use App\Http\Requests\Inventory\InventoryConsumeRequest;
use App\Http\Requests\Inventory\InventoryMoveRequest;
use App\Http\Requests\Inventory\InventoryUpdateRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\InventoryResponseFactory;
use App\Models\Inventory;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

/**
 * 在庫のコントローラー
 */
final class InventoryController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param InventoryService $service 在庫のサービス
     * @param InventoryResponseFactory $factory 在庫レスポンスファクトリ
     */
    public function __construct(
        private readonly InventoryService $service,
        private readonly InventoryResponseFactory $factory,
    ) {}

    /**
     * 在庫一覧を取得する。
     *
     * @param InventoryIndexRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function index(InventoryIndexRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromList(
                result: $this->service->list(
                    user: $this->resolveAuthUser(),
                    query: $request->listQuery(),
                    filters: array_filter([
                        'containerId' => $request->query('containerId'),
                        'foodId' => $request->query('foodId'),
                        'expiredBefore' => $request->query('expiredBefore'),
                    ]),
                ),
            ),
        );
    }

    /**
     * 在庫詳細を取得する。
     *
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function show(Inventory $inventory): JsonResponse
    {
        $this->authorize('view', $inventory);

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->detail(inventory: $inventory),
            ),
        );
    }

    /**
     * 在庫を新規登録する。
     *
     * @param InventoryStoreRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function store(InventoryStoreRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->store(
                    user: $this->resolveAuthUser(),
                    foodId: (string) $validated['foodId'],
                ),
            ),
            status: Response::HTTP_CREATED,
        );
    }

    /**
     * 在庫を削除する。
     *
     * @param Inventory $inventory 削除対象の在庫
     * @return JsonResponse JSONレスポンス
     */
    public function destroy(Inventory $inventory): JsonResponse
    {
        $this->authorize('delete', $inventory);
        $this->service->delete(
            inventory: $inventory,
            user: $this->resolveAuthUser(),
        );

        return ApiResponse::success(status: Response::HTTP_NO_CONTENT);
    }

    /**
     * 在庫を編集する。
     *
     * @param InventoryUpdateRequest $request HTTPリクエスト
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function update(InventoryUpdateRequest $request, Inventory $inventory): JsonResponse
    {
        $this->authorize('operate', $inventory);
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->update(
                    inventory: $inventory,
                    containerId: (string) $validated['containerId'],
                    quantity: (int) $validated['quantity'],
                    expiredAt: isset($validated['expiredAt']) ? (string) $validated['expiredAt'] : null,
                    user: $this->resolveAuthUser(),
                ),
            ),
        );
    }

    /**
     * 在庫を消費する。
     *
     * @param InventoryConsumeRequest $request HTTPリクエスト
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function consume(InventoryConsumeRequest $request, Inventory $inventory): JsonResponse
    {
        $this->authorize('operate', $inventory);

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->consume(
                    inventory: $inventory,
                    quantity: $request->validated()['quantity'],
                    user: $this->resolveAuthUser(),
                ),
            ),
        );
    }

    /**
     * 在庫を移動する。
     *
     * @param InventoryMoveRequest $request HTTPリクエスト
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function move(InventoryMoveRequest $request, Inventory $inventory): JsonResponse
    {
        $this->authorize('operate', $inventory);

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->move(
                    inventory: $inventory,
                    containerId: $request->validated()['containerId'],
                    user: $this->resolveAuthUser(),
                ),
            ),
        );
    }

    /**
     * 在庫を期限切れ処理する。
     *
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function expire(Inventory $inventory): JsonResponse
    {
        $this->authorize('operate', $inventory);

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->expire(
                    inventory: $inventory,
                    user: $this->resolveAuthUser(),
                ),
            ),
        );
    }

    /**
     * 在庫を廃棄する。
     *
     * @param Inventory $inventory 在庫
     * @return JsonResponse JSONレスポンス
     */
    public function discard(Inventory $inventory): JsonResponse
    {
        $this->authorize('operate', $inventory);

        return ApiResponse::success(
            data: $this->factory->fromInventory(
                inventory: $this->service->discard(
                    inventory: $inventory,
                    user: $this->resolveAuthUser(),
                ),
            ),
        );
    }
}
