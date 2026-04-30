<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_password_reset_tokens', function (Blueprint $table): void {

            $table->comment('パスワードリセット要求トークン管理テーブル');

            $table->ulid('id')
                ->primary()
                ->comment('トークンレコードID');

            $table->string('email')
                ->index()
                ->comment('パスワードリセット対象のメールアドレス');

            $table->string('token_hash', 64)
                ->index()
                ->comment('リセット用トークンのハッシュ値');

            $table->timestamp('expires_at')
                ->comment('トークン有効期限');

            $table->timestamp('used_at')
                ->nullable()
                ->comment('トークン使用日時');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_password_reset_tokens');
    }
};
