<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Repository;

use Illuminate\Database\Eloquent\Model;

/**
 * @template TModel of Model
 */
abstract class BaseRepository
{
    /**
     * @return class-string<TModel>
     */
    abstract protected function modelClass(): string;

    /**
     * @param array<string, mixed> $attributes
     * @return TModel
     */
    public function create(array $attributes): Model
    {
        /** @var TModel */
        return $this->modelClass()::query()->create($attributes);
    }

    /**
     * @param TModel $model
     * @param array<string, mixed> $attributes
     * @return TModel
     */
    public function update(Model $model, array $attributes): Model
    {
        $model->update($attributes);

        /** @var TModel */
        return $model->refresh();
    }

    /**
     * @param TModel $model
     */
    public function delete(Model $model): void
    {
        $model->delete();
    }
}
