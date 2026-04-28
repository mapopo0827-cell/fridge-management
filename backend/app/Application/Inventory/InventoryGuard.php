<?php

declare(strict_types=1);

namespace App\Application\Inventory;

use App\Exceptions\DomainException;
use App\Models\Inventory;

/**
 * 在庫のガード（ビジネス制約の検証）
 */
final class InventoryGuard
{
    /**
     * 消費可能であることを検証する。
     *
     * @param Inventory $inventory 在庫
     * @param int $quantity 消費数量
     * @throws DomainException 消費不可の場合
     */
    public function assertCanConsume(Inventory $inventory, int $quantity): void
    {
        if ($inventory->quantity <= 0) {
            throw new DomainException('在庫が0のため消費できません');
        }

        if ($quantity > $inventory->quantity) {
            throw new DomainException('消費数量が在庫数量を超えています');
        }
    }

    /**
     * 期限切れ処理可能であることを検証する。
     *
     * @param Inventory $inventory 在庫
     * @throws DomainException 期限切れ処理不可の場合
     */
    public function assertCanExpire(Inventory $inventory): void
    {
        if ($inventory->quantity <= 0) {
            throw new DomainException('在庫が0のため期限切れ処理できません');
        }
    }

    /**
     * 廃棄可能であることを検証する。
     *
     * @param Inventory $inventory 在庫
     * @throws DomainException 廃棄不可の場合
     */
    public function assertCanDiscard(Inventory $inventory): void
    {
        if ($inventory->quantity <= 0) {
            throw new DomainException('在庫が0のため廃棄できません');
        }
    }
}
