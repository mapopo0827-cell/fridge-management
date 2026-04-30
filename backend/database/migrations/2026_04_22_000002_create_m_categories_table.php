<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_categories', function (Blueprint $table) {
            $table->comment('カテゴリマスタ');

            $table->ulid('id')
                ->primary()
                ->comment('カテゴリID');

            $table->string('name')
                ->comment('カテゴリ名');

            $table->timestamps();

            $table->unique('name');
            $table->index('name');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_categories');
    }
};
