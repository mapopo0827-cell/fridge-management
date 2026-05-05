import 'server-only';
import { cache } from 'react';

import { getList } from '@/shared/api/client/list';
import { inventoryCache } from '@/shared/cache/inventory';
import type { InventorySort, ListInventories200, PageInfo } from '@/__generated__/model';
import { buildInventoryPageViewModel } from '@/features/inventory/assemblers/buildInventoryPageViewModel';
import type { InventoryPageView } from '@/features/inventory/view-models/InventoryPageView';
import type { ListQuery } from '@/shared/query/list';

export interface InventoryListQuery extends ListQuery<InventorySort> {
    containerId?: string;
    foodId?: string;
    expiredBefore?: string;
}

export interface InventoryPageResult extends InventoryPageView {
    pageInfo: PageInfo;
}

const loadInventoryPageCached = cache(
    async (params: InventoryListQuery): Promise<InventoryPageResult> => {
        const data = await getList<ListInventories200, InventorySort>(
            '/inventories',
            params,
            {
                revalidate: 30,
                tags: [
                    inventoryCache.list,
                ],
            },
        );

        return {
            ...buildInventoryPageViewModel(data.items),
            pageInfo: data.pageInfo,
        };
    },
);

export async function loadInventoryPage(
    params: InventoryListQuery = {},
): Promise<InventoryPageResult> {
    return loadInventoryPageCached(params);
}
