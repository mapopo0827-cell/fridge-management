<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Container;

use App\Models\Container;
use App\Infrastructure\Persistence\Repository\BaseRepository;

/**
 * 保管場所のリポジトリ
 */
final class ContainerRepository extends BaseRepository
{
    /**
     * @return class-string<Container>
     */
    protected function modelClass(): string
    {
        return Container::class;
    }
}
