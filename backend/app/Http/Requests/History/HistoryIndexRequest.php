<?php

declare(strict_types=1);

namespace App\Http\Requests\History;

use App\__Generated__\Enums\InventoryHistorySort;
use App\Http\Requests\BaseRequest;
use Illuminate\Validation\Rule;

/**
 * 在庫履歴一覧取得のHTTPリクエスト
 */
final class HistoryIndexRequest extends BaseRequest
{
    public function rules(): array
    {
        return array_merge(parent::rules(), [
            'sort' => ['nullable', 'string', Rule::in(array_column(InventoryHistorySort::cases(), 'value'))],
            'order' => ['nullable', 'string', 'in:asc,desc'],
            'q' => ['nullable', 'string', 'min:1', 'max:100'],
        ]);
    }
}
