<?php

declare(strict_types=1);

namespace App\Http\Controllers\User;

use App\Http\Controllers\BaseController;
use App\Http\Requests\User\UserIndexRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\PageInfoFactory;
use App\Http\Responses\Factories\UserResponseFactory;
use App\Infrastructure\Persistence\User\UserQuery;
use App\Models\User;
use Illuminate\Http\JsonResponse;

/**
 * ユーザーのコントローラー
 */
final class UserController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param UserQuery $query ユーザーのクエリ
     * @param UserResponseFactory $factory ユーザーレスポンスファクトリ
     */
    public function __construct(
        private readonly UserQuery $query,
        private readonly UserResponseFactory $factory,
    ) {}

    /**
     * ユーザー一覧を取得する。
     *
     * @param UserIndexRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function index(UserIndexRequest $request): JsonResponse
    {
        $result = $this->query->paginate(
            page: $request->page(),
            perPage: $request->perPage(),
        );

        return ApiResponse::success(data: [
            'items' => array_map(
                fn(User $user) => $this->factory->fromUser(user: $user),
                $result['items'],
            ),
            'pageInfo' => PageInfoFactory::fromPaginator(paginator: $result['paginator']),
        ]);
    }

    /**
     * ユーザー詳細を取得する。
     *
     * @param User $user ユーザー
     * @return JsonResponse JSONレスポンス
     */
    public function show(User $user): JsonResponse
    {
        return ApiResponse::success(data: $this->factory->fromUser(user: $user));
    }
}
