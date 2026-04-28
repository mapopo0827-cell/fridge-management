<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Inventory;
use App\Models\InventoryHistory;
use App\__Generated__\Enums\EventType;
use Illuminate\Database\Seeder;

class InventoryHistorySeeder extends Seeder
{
    public function run(): void
    {
        Inventory::all()->each(function (Inventory $inventory) {
            InventoryHistory::factory()->create([
                'inventory_id' => $inventory->id,
                'event_type' => EventType::CREATED->value,
                'payload' => [
                    'before' => null,
                    'after' => [
                        'quantity' => $inventory->quantity,
                        'container_id' => $inventory->container_id,
                    ],
                ],
                'operated_by' => $inventory->user_id,
                'created_at' => $inventory->created_at,
            ]);
        });
    }
}
