<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Inventory;

use App\Models\Inventory;
use App\Models\InventoryHistory;
use App\Models\User;
use App\Infrastructure\Persistence\Repository\BaseRepository;
use App\__Generated__\Enums\EventType;

/**
 * 在庫のリポジトリ
 */
final class InventoryRepository extends BaseRepository
{
    /**
     * @return class-string<Inventory>
     */
    protected function modelClass(): string
    {
        return Inventory::class;
    }

    /**
     * 在庫履歴を作成する。
     *
     * @param Inventory $inventory 在庫
     * @param EventType $eventType イベント種別
     * @param User $user 操作ユーザー
     * @param array<string, mixed> $payload 変更内容
     * @return InventoryHistory 在庫履歴
     */
    public function createHistory(
        Inventory $inventory,
        EventType $eventType,
        User $user,
        array $payload,
    ): InventoryHistory {
        return InventoryHistory::query()->create([
            'inventory_id' => $inventory->id,
            'event_type' => $eventType->value,
            'payload' => $payload,
            'operated_by' => $user->id,
            'created_at' => now(),
        ]);
    }
}
