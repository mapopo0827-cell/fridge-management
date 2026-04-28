<?php

declare(strict_types=1);

namespace App\Http\Controllers\Rbac;

use App\Application\Rbac\RbacService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\Rbac\AssignRoleRequest;
use App\Http\Responses\ApiResponse;
use App\Infrastructure\Persistence\Rbac\RbacQuery;
use App\Models\User;
use Illuminate\Http\JsonResponse;

/**
 * RBAC（ロール・権限）のコントローラー
 */
final class RbacController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param RbacService $service RBACのサービス
     * @param RbacQuery $query RBACのクエリ
     */
    public function __construct(
        private readonly RbacService $service,
        private readonly RbacQuery $query,
    ) {}

    /**
     * ロール一覧を取得する。
     *
     * @return JsonResponse JSONレスポンス
     */
    public function roles(): JsonResponse
    {
        return ApiResponse::success(data: $this->query->allRoles());
    }

    /**
     * 権限一覧を取得する。
     *
     * @return JsonResponse JSONレスポンス
     */
    public function permissions(): JsonResponse
    {
        return ApiResponse::success(data: $this->query->allPermissions());
    }

    /**
     * ユーザーにロールを付与する。
     *
     * @param AssignRoleRequest $request HTTPリクエスト
     * @param User $user ユーザー
     * @return JsonResponse JSONレスポンス
     */
    public function assignRole(AssignRoleRequest $request, User $user): JsonResponse
    {
        $this->service->assignRole(
            user: $user,
            roleId: $request->validated()['roleId'],
        );

        return ApiResponse::success(data: ['message' => 'Role assigned successfully']);
    }
}
