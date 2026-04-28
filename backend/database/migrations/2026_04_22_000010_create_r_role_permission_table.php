<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('r_role_permission', function (Blueprint $table) {
            $table->comment('ロール権限関連');

            $table->foreignUlid('role_id')
                ->comment('ロールID')
                ->constrained('m_roles')
                ->cascadeOnDelete();

            $table->foreignUlid('permission_id')
                ->comment('権限ID')
                ->constrained('m_permissions')
                ->cascadeOnDelete();

            $table->timestamps();

            $table->primary(['role_id', 'permission_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('r_role_permission');
    }
};
