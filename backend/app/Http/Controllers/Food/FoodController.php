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
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

final class FoodController extends BaseController
{
    public function __construct(
        private readonly FoodService $service,
        private readonly FoodResponseFactory $factory,
    ) {}

    /**
     * 食材一覧を取得する。
     */
    public function index(FoodIndexRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromList(
                result: $this->service->list(
                    user: $this->resolveAuthUser(),
                    query: $request->listQuery(),
                ),
            ),
        );
    }

    /**
     * 食材を新規登録する。
     */
    public function store(FoodStoreRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromFood(
                food: $this->service->store(
                    input: $request->validated(),
                    user: $this->resolveAuthUser(),
                ),
            ),
            status: Response::HTTP_CREATED,
        );
    }

    /**
     * 食材を更新する。
     */
    public function update(FoodUpdateRequest $request, string $food): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromFood(
                food: $this->service->update(
                    foodId: $food,
                    input: $request->validated(),
                    user: $this->resolveAuthUser(),
                ),
            ),
        );
    }

    /**
     * 食材を削除する。
     */
    public function destroy(string $food): JsonResponse
    {
        $this->service->delete(
            foodId: $food,
            user: $this->resolveAuthUser(),
        );

        return ApiResponse::success(status: Response::HTTP_NO_CONTENT);
    }
}
