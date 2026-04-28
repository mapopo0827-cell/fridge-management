<?php

declare(strict_types=1);

namespace App\Http\Requests\Food;

use App\__Generated__\Enums\FoodSort;
use App\Http\Requests\BaseRequest;
use Illuminate\Validation\Rule;

/**
 * 食材一覧取得のHTTPリクエスト
 */
final class FoodIndexRequest extends BaseRequest
{
    public function rules(): array
    {
        // TODO: 自動出力で出したい
        return array_merge(parent::rules(), [
            'sort' => ['nullable', 'string', Rule::in(array_column(FoodSort::cases(), 'value'))],
            'order' => ['nullable', 'string', 'in:asc,desc'],
            'q' => ['nullable', 'string', 'min:1', 'max:100'],
        ]);
    }
}
