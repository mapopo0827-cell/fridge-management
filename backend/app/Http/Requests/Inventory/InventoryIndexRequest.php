<?php

declare(strict_types=1);

namespace App\Http\Requests\Inventory;

use App\__Generated__\Enums\InventorySort;
use App\Http\Requests\BaseRequest;
use Illuminate\Validation\Rule;

/**
 * 在庫一覧取得のHTTPリクエスト
 */
final class InventoryIndexRequest extends BaseRequest
{
    public function rules(): array
    {
        return array_merge(parent::rules(), [
            'sort' => ['nullable', 'string', Rule::in(array_column(InventorySort::cases(), 'value'))],
            'order' => ['nullable', 'string', 'in:asc,desc'],
            'q' => ['nullable', 'string', 'min:1', 'max:100'],
        ]);
    }
}
