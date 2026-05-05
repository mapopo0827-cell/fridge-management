import 'server-only';
import { cache } from 'react';

import { getList } from '@/shared/api/client/list';
import { inventoryCache } from '@/shared/cache/inventory';
import type { InventorySort, ListInventories200, PageInfo } from '@/__generated__/model';
import { buildDashboardPageView } from '@/features/dashboard/assemblers/buildDashboardPageView';
import type { DashboardPageView } from '@/features/dashboard/view-models/DashboardPageView';
import type { ListQuery } from '@/shared/query/list';

export interface DashboardPageResult extends DashboardPageView {
    pageInfo: PageInfo;
}

const loadDashboardPageCached = cache(
    async (params: ListQuery<InventorySort>): Promise<DashboardPageResult> => {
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

        return buildDashboardPageView(data.items, data.pageInfo);
    },
);

export async function loadDashboardPage(
    params: ListQuery<InventorySort> = {},
): Promise<DashboardPageResult> {
    return loadDashboardPageCached(params);
}
