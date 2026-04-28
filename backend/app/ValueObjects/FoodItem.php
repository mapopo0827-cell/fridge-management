<?php

declare(strict_types=1);

namespace App\ValueObjects;

use App\Exceptions\DomainException;
use JsonSerializable;

/**
 * 食材アイテムのValueObject
 */
final readonly class FoodItem implements JsonSerializable
{
    private const MAX_NAME_LENGTH = 100;
    private const MIN_QUANTITY = 1;

    public function __construct(
        public string $name,
        public int $quantity,
    ) {
        $this->validate();
    }

    private function validate(): void
    {
        if (trim($this->name) === '') {
            throw new DomainException('食材名は必須です', 'INVALID_FOOD_NAME');
        }

        if (mb_strlen($this->name) > self::MAX_NAME_LENGTH) {
            throw new DomainException('食材名は100文字以内で指定してください', 'INVALID_FOOD_NAME');
        }

        if ($this->quantity < self::MIN_QUANTITY) {
            throw new DomainException('数量は1以上を指定してください', 'INVALID_FOOD_QUANTITY');
        }
    }

    public function jsonSerialize(): array
    {
        return [
            'name' => $this->name,
            'quantity' => $this->quantity,
        ];
    }
}
