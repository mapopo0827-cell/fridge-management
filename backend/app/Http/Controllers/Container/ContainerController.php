<?php

declare(strict_types=1);

namespace App\Http\Controllers\Container;

use App\Application\Container\ContainerService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\Container\ContainerIndexRequest;
use App\Http\Requests\Container\ContainerStoreRequest;
use App\Http\Requests\Container\ContainerUpdateRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\ContainerResponseFactory;
use App\Models\Container;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

/**
 * 保管場所のコントローラー
 */
final class ContainerController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param ContainerService $service 保管場所のサービス
     * @param ContainerResponseFactory $factory 保管場所レスポンスファクトリ
     */
    public function __construct(
        private readonly ContainerService $service,
        private readonly ContainerResponseFactory $factory,
    ) {}

    /**
     * 保管場所一覧を取得する。
     *
     * @param ContainerIndexRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function index(ContainerIndexRequest $request): JsonResponse
    {
        $data = $this->factory->fromList(
            result: $this->service->list(
                user: $this->resolveAuthUser(),
                query: $request->listQuery(),
            ),
        );

        return ApiResponse::success(data: $data);
    }

    /**
     * 保管場所を新規登録する。
     *
     * @param ContainerStoreRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function store(ContainerStoreRequest $request): JsonResponse
    {
        return ApiResponse::success(
            data: $this->factory->fromContainer(
                container: $this->service->store(
                    user: $this->resolveAuthUser(),
                    input: $request->validated(),
                ),
            ),
            status: Response::HTTP_CREATED,
        );
    }

    /**
     * 保管場所を更新する。
     *
     * @param ContainerUpdateRequest $request HTTPリクエスト
     * @param Container $container 更新対象の保管場所
     * @return JsonResponse JSONレスポンス
     */
    public function update(ContainerUpdateRequest $request, Container $container): JsonResponse
    {
        $this->authorize('update', $container);

        return ApiResponse::success(
            data: $this->factory->fromContainer(
                container: $this->service->update(
                    container: $container,
                    input: $request->validated(),
                ),
            ),
        );
    }

    /**
     * 保管場所を削除する。
     *
     * @param Container $container 削除対象の保管場所
     * @return JsonResponse JSONレスポンス
     */
    public function destroy(Container $container): JsonResponse
    {
        // TODO:権限の設定位置ここでいいの？→権限実装時に一緒に修正
        $this->authorize('delete', $container);

        $this->service->delete(container: $container);

        return ApiResponse::success(status: Response::HTTP_NO_CONTENT);
    }
}
