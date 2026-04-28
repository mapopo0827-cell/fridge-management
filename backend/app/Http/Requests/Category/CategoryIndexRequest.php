<?php

declare(strict_types=1);

namespace App\Http\Requests\Category;

use App\__Generated__\Enums\CategorySort;
use App\Http\Requests\BaseRequest;
use Illuminate\Validation\Rule;

/**
 * カテゴリ一覧取得のHTTPリクエスト
 */
final class CategoryIndexRequest extends BaseRequest
{
    public function rules(): array
    {
        return array_merge(parent::rules(), [
            'sort' => ['nullable', 'string', Rule::in(array_column(CategorySort::cases(), 'value'))],
            'order' => ['nullable', 'string', 'in:asc,desc'],
            'q' => ['nullable', 'string', 'min:1', 'max:100'],
        ]);
    }
}
