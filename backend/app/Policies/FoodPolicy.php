<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\Food;
use App\Models\User;

/**
 * 食材の認可ポリシー
 *
 * 設計判断:
 * - Food は user_id を持たない「共有マスタデータ」
 * - 誰でも閲覧可能（マスタ参照）
 * - 作成・更新・削除は認証済みユーザー全員に許可
 * - 将来的に管理者のみに制限したい場合は create/update/delete を admin チェックに変更
 */
class FoodPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Food $food): bool
    {
        return true;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Food $food): bool
    {
        return true;
    }

    public function delete(User $user, Food $food): bool
    {
        return true;
    }
}
