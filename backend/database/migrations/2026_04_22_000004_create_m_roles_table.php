<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_roles', function (Blueprint $table) {
            $table->comment('ロールマスタ');

            $table->ulid('id')
                ->primary()
                ->comment('ロールID');

            $table->string('name')
                ->unique()
                ->comment('ロール名');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_roles');
    }
};
