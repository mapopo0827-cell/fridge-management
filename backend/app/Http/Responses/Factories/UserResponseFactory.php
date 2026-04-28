<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Responses\User\UserResponse;
use App\Models\User;

/**
 * ユーザーレスポンスを生成する
 */
class UserResponseFactory
{
    /**
     * ユーザーレスポンスを作成する。
     *
     * @param User $user ユーザー
     * @return UserResponse ユーザーレスポンス
     */
    public function fromUser(User $user): UserResponse
    {
        $user->loadMissing(['roles:id,name']);

        return new UserResponse(
            id: (string) $user->id,
            name: $user->name,
            email: $user->email,
            createdAt: $user->created_at->toIso8601String(),
            updatedAt: $user->updated_at->toIso8601String(),
            roles: $user->roles->pluck('name')->values()->all(),
        );
    }
}
