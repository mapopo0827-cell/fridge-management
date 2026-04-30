<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_permissions', function (Blueprint $table) {
            $table->comment('権限マスタ');

            $table->ulid('id')
                ->primary()
                ->comment('権限ID');

            $table->string('name')
                ->unique()
                ->comment('権限名');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_permissions');
    }
};
