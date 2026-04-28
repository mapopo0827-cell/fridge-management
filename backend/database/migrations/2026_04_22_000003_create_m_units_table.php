<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_units', function (Blueprint $table) {
            $table->comment('単位マスタ');

            $table->ulid('id')
                ->primary()
                ->comment('単位ID');

            $table->string('name')
                ->unique()
                ->comment('単位名');

            $table->string('type', 20)
                ->comment('単位種別');

            $table->decimal('base_ratio', 10, 4)
                ->comment('基準換算比率');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_units');
    }
};
