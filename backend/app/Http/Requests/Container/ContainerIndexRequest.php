<?php

declare(strict_types=1);

namespace App\Http\Requests\Container;

use App\__Generated__\Enums\ContainerSort;
use App\Http\Requests\BaseRequest;
use Illuminate\Validation\Rule;

/**
 * 保管場所一覧取得のHTTPリクエスト
 */
final class ContainerIndexRequest extends BaseRequest
{
    public function rules(): array
    {
        // TODO:これ自動生成いける？
        return array_merge(parent::rules(), [
            'sort' => ['nullable', 'string', Rule::in(array_column(ContainerSort::cases(), 'value'))],
            'order' => ['nullable', 'string', 'in:asc,desc'],
            'q' => ['nullable', 'string', 'min:1', 'max:100'],
        ]);
    }
}
