<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_foods', function (Blueprint $table) {
            $table->comment('食品マスタ');

            $table->ulid('id')
                ->primary()
                ->comment('食品ID');

            $table->string('name')
                ->comment('食品名');

            $table->string('category')
                ->nullable()
                ->comment('食品カテゴリ');

            $table->timestamps();

            $table->index('name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_foods');
    }
};
