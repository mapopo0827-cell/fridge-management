<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('m_users', function (Blueprint $table) {
            $table->comment('ユーザーマスタ');

            $table->ulid('id')
                ->primary()
                ->comment('ユーザーID');

            $table->string('name')
                ->comment('ユーザー名');
            $table->string('email')
                ->unique()
                ->comment('メールアドレス');

            $table->string('password')
                ->comment('パスワード');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('m_users');
    }
};
