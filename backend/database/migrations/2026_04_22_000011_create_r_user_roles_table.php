<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('r_user_roles', function (Blueprint $table) {
            $table->comment('ユーザーロール関連');

            $table->foreignUlid('user_id')
                ->comment('ユーザーID')
                ->constrained('m_users')
                ->cascadeOnDelete();

            $table->foreignUlid('role_id')
                ->comment('ロールID')
                ->constrained('m_roles')
                ->cascadeOnDelete();

            $table->timestamps();

            $table->primary(['user_id', 'role_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('r_user_roles');
    }
};
