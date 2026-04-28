<?php

declare(strict_types=1);

namespace App\Infrastructure\Persistence\Query;

enum LikeMatchType: string
{
    case PARTIAL = 'partial';
    case PREFIX = 'prefix';
    case SUFFIX = 'suffix';
    case EXACT = 'exact';

    public function toPattern(string $value): string
    {
        return match ($this) {
            self::PARTIAL => "%{$value}%",
            self::PREFIX  => "{$value}%",
            self::SUFFIX  => "%{$value}",
            self::EXACT   => $value,
        };
    }
}
