<?php

declare(strict_types=1);

namespace App\Http\Controllers\Food;

use App\Application\Food\FoodService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\Food\FoodIndexRequest;
use App\Http\Requests\Food\FoodStoreRequest;
use App\Http\Requests\Food\FoodUpdateRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\FoodResponseFactory;
use App\Models\Food;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

/**
 * 食材のコントローラー
 */
final class FoodController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param FoodService $service 食材のサービス
     * @param FoodResponseFactory $factory 食材レスポンスファクトリ
     */
    public function __construct(
        private readonly FoodService $service,
        private readonly FoodResponseFactory $factory,
    ) {}

    /**
     * 食材一覧を取得する。
     *
     * @param FoodIndexRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function index(FoodIndexRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromList(
                result: $this->service->list(
                    query: $request->listQuery(),
                ),
            ),
        );
    }

    /**
     * 食材を新規登録する。
     *
     * @param FoodStoreRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function store(FoodStoreRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromFood(
                food: $this->service->store(input: $request->validated()),
            ),
            status: Response::HTTP_CREATED,
        );
    }

    /**
     * 食材を更新する。
     *
     * @param FoodUpdateRequest $request HTTPリクエスト
     * @param Food $food 更新対象の食材
     * @return JsonResponse JSONレスポンス
     */
    public function update(FoodUpdateRequest $request, Food $food): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromFood(
                food: $this->service->update(
                    food: $food,
                    input: $request->validated(),
                ),
            ),
        );
    }

    /**
     * 食材を削除する。
     *
     * @param Food $food 削除対象の食材
     * @return JsonResponse JSONレスポンス
     */
    public function destroy(Food $food): JsonResponse
    {
        $this->service->delete(food: $food);

        return ApiResponse::success(status: Response::HTTP_NO_CONTENT);
    }
}
