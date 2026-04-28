<?php

declare(strict_types=1);

namespace App\Http\Controllers\Category;

use App\Application\Category\CategoryService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\Category\CategoryIndexRequest;
use App\Http\Requests\Category\CategoryStoreRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\CategoryResponseFactory;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

/**
 * カテゴリのコントローラー
 */
final class CategoryController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param CategoryService $service カテゴリのサービス
     * @param CategoryResponseFactory $factory カテゴリレスポンスファクトリ
     */
    public function __construct(
        private readonly CategoryService $service,
        private readonly CategoryResponseFactory $factory,
    ) {}

    /**
     * カテゴリ一覧を取得する。
     *
     * @param CategoryIndexRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function index(CategoryIndexRequest $request): JsonResponse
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
     * カテゴリを新規登録する。
     *
     * @param CategoryStoreRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function store(CategoryStoreRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromCategory(
                category: $this->service->store(input: $request->validated()),
            ),
            status: Response::HTTP_CREATED,
        );
    }

    /**
     * カテゴリを更新する。
     *
     * @param CategoryStoreRequest $request HTTPリクエスト
     * @param Category $category 更新対象のカテゴリ
     * @return JsonResponse JSONレスポンス
     */
    public function update(CategoryStoreRequest $request, Category $category): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromCategory(
                category: $this->service->update(
                    category: $category,
                    input: $request->validated(),
                ),
            ),
        );
    }

    /**
     * カテゴリを削除する。
     *
     * @param Category $category 削除対象のカテゴリ
     * @return JsonResponse JSONレスポンス
     */
    public function destroy(Category $category): JsonResponse
    {
        $this->service->delete(category: $category);

        return ApiResponse::success(status: Response::HTTP_NO_CONTENT);
    }
}
