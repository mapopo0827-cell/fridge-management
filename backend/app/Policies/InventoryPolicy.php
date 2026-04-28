<?php

declare(strict_types=1);

namespace App\Policies;

use App\Models\Inventory;
use App\Models\User;

/**
 * 在庫の認可ポリシー
 *
 * 設計判断:
 * - Inventory は user_id を持つ「ユーザー所有リソース」
 * - 在庫操作（消費・移動・期限切れ・廃棄）は所有者 or 管理者のみ
 * - 閲覧は自分の在庫のみ（Service側でフィルタ済み）
 * - 全操作メソッドを定義し、Controller から $this->authorize() で呼べるようにする
 */
class InventoryPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, Inventory $inventory): bool
    {
        return $user->id === $inventory->user_id
            || $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, Inventory $inventory): bool
    {
        return $user->id === $inventory->user_id
            || $this->isAdmin($user);
    }

    public function delete(User $user, Inventory $inventory): bool
    {
        return $user->id === $inventory->user_id
            || $this->isAdmin($user);
    }

    /**
     * 在庫操作（consume / move / expire / discard）共通の認可
     *
     * 全操作に同一の所有権チェックを適用する。
     * 将来的に操作別に権限を分けたい場合はメソッドを分割する。
     */
    public function operate(User $user, Inventory $inventory): bool
    {
        return $user->id === $inventory->user_id
            || $this->isAdmin($user);
    }

    private function isAdmin(User $user): bool
    {
        return $user->roles->contains('name', 'admin');
    }
}
