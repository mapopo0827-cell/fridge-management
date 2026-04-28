<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Unit;

use App\Infrastructure\Persistence\Query\BaseQuery;
use App\Models\Unit;

final class UnitQuery extends BaseQuery
{
    public function findDefaultForInventory(): ?Unit
    {
        return Unit::query()
            ->where('type', 'count')
            ->orderBy('base_ratio')
            ->orderBy('created_at')
            ->first();
    }
}
