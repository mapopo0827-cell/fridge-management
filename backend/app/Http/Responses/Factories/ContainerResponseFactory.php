<?php

declare(strict_types=1);

namespace App\Http\Responses\Factories;

use App\__Generated__\Enums\ContainerType;
use App\__Generated__\Responses\Container\ContainerResponse;
use App\__Generated__\Responses\Page\PageInfo;
use App\Models\Container;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

/**
 * 保管場所レスポンスを生成する
 */
class ContainerResponseFactory
{
    /**
     * 保管場所レスポンスを作成する。
     *
     * @param Container $container 保管場所
     * @return ContainerResponse 保管場所レスポンス
     */
    public function fromContainer(Container $container): ContainerResponse
    {
        return new ContainerResponse(
            id: (string) $container->id,
            userId: (string) $container->user_id,
            name: $container->name,
            type: ContainerType::from($container->type),
            createdAt: $container->created_at->toIso8601String(),
            updatedAt: $container->updated_at->toIso8601String(),
        );
    }

    /**
     * 保管場所一覧レスポンスを作成する。
     *
     * @param array{items: Container[], paginator: LengthAwarePaginator} $result クエリ結果
     * @return array{items: ContainerResponse[], pageInfo: PageInfo} 保管場所一覧レスポンス
     */
    public function fromList(array $result): array
    {
        return [
            'items' => array_map(
                fn(Container $container) => $this->fromContainer(container: $container),
                $result['items'],
            ),
            'pageInfo' => PageInfoFactory::fromPaginator(paginator: $result['paginator']),
        ];
    }
}
