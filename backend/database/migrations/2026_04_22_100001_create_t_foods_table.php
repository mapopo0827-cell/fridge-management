<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_foods', function (Blueprint $table) {
            $table->comment('食品マスタ');

            $table->ulid('id')
                ->primary()
                ->comment('食品ID');

            $table->string('name')
                ->comment('食品名');

            $table->foreignUlid('user_id')
                ->comment('ユーザーID')
                ->constrained('m_users')
                ->cascadeOnDelete();

            $table->foreignUlid('category_id')
                ->comment('カテゴリID')
                ->constrained('m_categories')
                ->restrictOnDelete();

            $table->timestamps();

            $table->index('name');
            $table->index('user_id');
            $table->index('category_id');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_foods');
    }
};
