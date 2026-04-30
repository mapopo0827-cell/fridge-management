<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('t_containers', function (Blueprint $table) {
            $table->comment('保管場所');

            $table->ulid('id')
                ->primary()
                ->comment('保管場所ID');

            $table->foreignUlid('user_id')
                ->comment('ユーザーID')
                ->constrained('m_users')
                ->cascadeOnDelete();

            $table->string('name')
                ->comment('保管場所名');

            $table->string('type', 20)
                ->comment('保管場所種別');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('t_containers');
    }
};
