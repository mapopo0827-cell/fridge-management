<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// TODO
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('m_foods', function (Blueprint $table) {
            $table->ulid('category_id')
                ->nullable()
                ->after('category')
                ->comment('カテゴリID（FK）');

            $table->foreign('category_id')
                ->references('id')
                ->on('m_categories')
                ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('m_foods', function (Blueprint $table) {
            $table->dropForeign(['category_id']);
            $table->dropColumn('category_id');
        });
    }
};
