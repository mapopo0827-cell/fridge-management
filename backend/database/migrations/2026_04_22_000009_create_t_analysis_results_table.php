<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_analysis_results', function (Blueprint $table) {
            $table->comment('解析結果');

            $table->ulid('id')
                ->primary()
                ->comment('解析結果ID');

            $table->foreignUlid('user_id')
                ->comment('ユーザーID')
                ->constrained('m_users')
                ->cascadeOnDelete();

            $table->string('image_path')
                ->comment('画像パス');

            $table->string('status', 20)
                ->default('pending')
                ->comment('解析状態');

            $table->json('result_json')
                ->nullable()
                ->comment('解析結果JSON');

            $table->text('error_message')
                ->nullable()
                ->comment('エラーメッセージ');

            $table->timestamps();

            $table->index(['user_id', 'status'], 'idx_analysis_results_user_status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_analysis_results');
    }
};
