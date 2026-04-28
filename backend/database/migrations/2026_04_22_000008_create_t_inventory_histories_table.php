<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_inventory_histories', function (Blueprint $table) {
            $table->comment('在庫履歴');

            $table->ulid('id')
                ->primary()
                ->comment('在庫履歴ID');

            $table->foreignUlid('inventory_id')
                ->comment('在庫ID')
                ->constrained('t_inventories')
                ->cascadeOnDelete();

            $table->string('event_type', 20)
                ->comment('イベント種別');

            $table->jsonb('payload')
                ->comment('履歴詳細データ');

            $table->foreignUlid('operated_by')
                ->comment('操作ユーザーID')
                ->constrained('m_users')
                ->restrictOnDelete();

            $table->timestamp('created_at')
                ->comment('作成日時');

            $table->index('inventory_id');
            $table->index('operated_by');
            $table->index('created_at');
        });

        if (DB::connection()->getDriverName() === 'pgsql') {
            DB::statement('CREATE INDEX idx_payload ON t_inventory_histories USING GIN (payload)');
        }
    }

    public function down(): void
    {
        Schema::dropIfExists('t_inventory_histories');
    }
};
