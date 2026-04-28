<?php

declare(strict_types=1);

namespace App\Application\User;

use App\Application\BaseService;
use App\Infrastructure\Persistence\User\UserRepository;
use App\Models\User;

/**
 * 認証ユーザーのプロフィール更新サービス
 */
final class UserProfileService extends BaseService
{
    /**
     * コンストラクタ
     *
     * @param UserRepository $repository ユーザーのリポジトリ
     */
    public function __construct(
        private readonly UserRepository $repository,
    ) {}

    /**
     * 認証ユーザーのプロフィールを更新する
     *
     * @param User $user 更新対象ユーザー
     * @param array<string, mixed> $input 入力値
     * @return User 更新後ユーザー
     */
    public function update(User $user, array $input): User
    {
        return $this->transaction(function () use ($user, $input): User {
            return $this->repository->update(
                model: $user,
                attributes: [
                    'name' => $input['name'],
                    'email' => $input['email'],
                ],
            );
        });
    }
}
