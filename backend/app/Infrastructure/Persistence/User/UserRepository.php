<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\User;

use App\Infrastructure\Persistence\Repository\BaseRepository;
use App\Models\User;

/**
 * ユーザーのリポジトリ
 */
final class UserRepository extends BaseRepository
{
    /**
     * @return class-string<User>
     */
    protected function modelClass(): string
    {
        return User::class;
    }
}
