<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_inventories', function (Blueprint $table) {
            $table->comment('在庫');

            $table->ulid('id')
                ->primary()
                ->comment('在庫ID');

            $table->foreignUlid('user_id')
                ->comment('ユーザーID')
                ->constrained('m_users')
                ->cascadeOnDelete();

            $table->foreignUlid('food_id')
                ->comment('食品ID')
                ->constrained('m_foods')
                ->restrictOnDelete();

            $table->foreignUlid('container_id')
                ->comment('保管場所ID')
                ->constrained('t_containers')
                ->restrictOnDelete();

            $table->foreignUlid('unit_id')
                ->comment('単位ID')
                ->constrained('m_units')
                ->restrictOnDelete();

            $table->integer('quantity')
                ->comment('数量');

            $table->date('expired_at')
                ->nullable()
                ->comment('賞味期限');

            $table->string('lot_no', 50)
                ->nullable()
                ->comment('ロット番号');

            $table->timestamps();

            $table->index(['user_id', 'container_id', 'expired_at']);
            $table->index(['user_id', 'food_id', 'container_id']);
            $table->index('expired_at');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_inventories');
    }
};
