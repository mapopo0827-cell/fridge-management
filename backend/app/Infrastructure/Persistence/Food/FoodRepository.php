<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Food;

use App\Models\Food;
use App\Infrastructure\Persistence\Repository\BaseRepository;

final class FoodRepository extends BaseRepository
{
    /**
     * @return class-string<Food>
     */
    protected function modelClass(): string
    {
        return Food::class;
    }

    /**
     * @param array<string, mixed> $attributes
     */
    public function createForUser(array $attributes, string $userId): Food
    {
        return $this->create([
            ...$attributes,
            'user_id' => $userId,
        ]);
    }

    /**
     * @param array<string, mixed> $attributes
     */
    public function updateById(string $id, array $attributes, string $userId): Food
    {
        $food = Food::query()
            ->where('id', $id)
            ->where('user_id', $userId)
            ->firstOrFail();

        $food->update($attributes);

        return $food->refresh();
    }

    public function deleteById(string $id, string $userId): void
    {
        Food::query()
            ->where('id', $id)
            ->where('user_id', $userId)
            ->delete();
    }
}
