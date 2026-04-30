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
        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->comment('パスワード再設定トークン管理');

            $table->string('email')
                ->primary()
                ->comment('パスワード再設定対象メールアドレス');

            $table->string('token')
                ->comment('パスワード再設定用トークン');

            $table->timestamp('created_at')
                ->nullable()->comment('トークン発行日時');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('password_reset_tokens');
    }
};
