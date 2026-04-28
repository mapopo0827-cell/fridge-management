<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use App\Models\UserRegistration;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_user_registrations', function (Blueprint $table) {
            $table->comment('ユーザー登録一時テーブル');

            $table->ulid('id')->primary()->comment('登録ID');

            $table->string('email')->comment('登録メールアドレス');

            $table->string('status')
                ->default(UserRegistration::STATUS_PENDING_EMAIL)
                ->comment('登録状態');

            $table->string('verification_token_hash', 64)
                ->index('idx_registration_verify_hash')
                ->comment('メール認証トークンハッシュ');

            $table->timestamp('verification_expires_at')
                ->comment('メール認証トークン有効期限');

            $table->timestamp('email_verified_at')
                ->nullable()
                ->comment('メール認証完了日時');

            $table->timestamp('completed_at')
                ->nullable()
                ->comment('登録完了日時');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_user_registrations');
    }
};
