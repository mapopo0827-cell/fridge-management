<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;


// TODO
return new class extends Migration
{
    public function up(): void
    {
        $now = now();

        $categoryNames = DB::table('m_foods')
            ->whereNotNull('category')
            ->where('category', '<>', '')
            ->distinct()
            ->pluck('category');

        foreach ($categoryNames as $categoryName) {
            DB::table('m_categories')->updateOrInsert(
                ['name' => $categoryName],
                ['updated_at' => $now, 'created_at' => $now],
            );
        }

        $categories = DB::table('m_categories')->pluck('id', 'name');

        DB::table('m_foods')
            ->whereNull('category_id')
            ->whereNotNull('category')
            ->where('category', '<>', '')
            ->get(['id', 'category'])
            ->each(function (object $food) use ($categories): void {
                $categoryId = $categories[$food->category] ?? null;

                if ($categoryId !== null) {
                    DB::table('m_foods')
                        ->where('id', $food->id)
                        ->update(['category_id' => $categoryId]);
                }
            });

        Schema::table('m_foods', function (Blueprint $table) {
            $table->dropColumn('category');
        });
    }

    public function down(): void
    {
        Schema::table('m_foods', function (Blueprint $table) {
            $table->string('category')
                ->nullable()
                ->after('name')
                ->comment('カテゴリ名');
        });

        $categoryNames = DB::table('m_categories')->pluck('name', 'id');

        DB::table('m_foods')
            ->whereNotNull('category_id')
            ->get(['id', 'category_id'])
            ->each(function (object $food) use ($categoryNames): void {
                $categoryName = $categoryNames[$food->category_id] ?? null;

                DB::table('m_foods')
                    ->where('id', $food->id)
                    ->update(['category' => $categoryName]);
            });
    }
};
