<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\Container;
use App\Models\User;

/**
 * 保管場所の認可ポリシー
 *
 * 設計判断:
 * - Container は user_id を持つ「ユーザー所有リソース」
 * - 一覧は自身のものだけ取得するため viewAny は常に許可
 * - 個別操作は所有者 or 管理者のみ許可
 * - 食材(Food)と異なり、ユーザーごとに独立したリソース
 */
class ContainerPolicy
{
    /**
     * 一覧の閲覧（Service側で user_id フィルタ済み）
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * 個別の閲覧
     */
    public function view(User $user, Container $container): bool
    {
        return $user->id === $container->user_id
            || $this->isAdmin($user);
    }

    /**
     * 新規作成（認証済みなら誰でも可）
     */
    public function create(User $user): bool
    {
        return true;
    }

    /**
     * 更新：所有者 or 管理者
     */
    public function update(User $user, Container $container): bool
    {
        return $user->id === $container->user_id
            || $this->isAdmin($user);
    }

    /**
     * 削除：所有者 or 管理者
     */
    public function delete(User $user, Container $container): bool
    {
        return $user->id === $container->user_id
            || $this->isAdmin($user);
    }

    private function isAdmin(User $user): bool
    {
        return $user->roles->contains('name', 'admin');
    }
}
