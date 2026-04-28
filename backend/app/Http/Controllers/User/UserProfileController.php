<?php

declare(strict_types=1);

namespace App\Http\Controllers\User;

use App\Application\User\UserProfileService;
use App\Http\Controllers\BaseController;
use App\Http\Requests\User\UserProfileUpdateRequest;
use App\Http\Responses\ApiResponse;
use App\Http\Responses\Factories\UserResponseFactory;
use Illuminate\Http\JsonResponse;

/**
 * 認証ユーザーのプロフィールコントローラー
 */
final class UserProfileController extends BaseController
{
    /**
     * コンストラクタ
     *
     * @param UserProfileService $service プロフィール更新サービス
     * @param UserResponseFactory $factory ユーザーレスポンスファクトリ
     */
    public function __construct(
        private readonly UserProfileService $service,
        private readonly UserResponseFactory $factory,
    ) {}

    /**
     * 認証ユーザーのプロフィールを取得する
     *
     * @return JsonResponse JSONレスポンス
     */
    public function show(): JsonResponse
    {
        return ApiResponse::success(data: $this->factory->fromUser(user: $this->resolveAuthUser()));
    }

    /**
     * 認証ユーザーのプロフィールを更新する
     *
     * @param UserProfileUpdateRequest $request HTTPリクエスト
     * @return JsonResponse JSONレスポンス
     */
    public function update(UserProfileUpdateRequest $request): JsonResponse
    {
        $updated = $this->service->update(
            user: $this->resolveAuthUser(),
            input: $request->validated(),
        );

        return ApiResponse::success(data: $this->factory->fromUser(user: $updated));
    }
}
