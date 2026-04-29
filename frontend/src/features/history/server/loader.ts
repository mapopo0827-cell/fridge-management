import 'server-only';
import { cache } from 'react';

import { getList } from '@/shared/api/client/list';
import type {
    InventoryHistorySort,
    ListInventoryHistories200,
    PageInfo,
} from '@/__generated__/model';
import { buildHistoryListItemViewModel } from '@/features/history/assemblers/buildHistoryListItemViewModel';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';
import type { ListQuery } from '@/shared/query/list';

export type HistoryListQuery = ListQuery<InventoryHistorySort>;

export interface HistoryPageResult {
    histories: HistoryListItem[];
    pageInfo: PageInfo;
}

const loadHistoryPageCached = cache(
    async (inventoryId: string, params: HistoryListQuery): Promise<HistoryPageResult> => {
        const data = await getList<ListInventoryHistories200, InventoryHistorySort>(
            `/inventories/${encodeURIComponent(inventoryId)}/histories`,
            params,
            { revalidate: 30 },
        );

        return {
            histories: buildHistoryListItemViewModel(data.items),
            pageInfo: data.pageInfo,
        };
    },
);

export async function loadHistoryPage(
    inventoryId: string,
    params: HistoryListQuery = {},
): Promise<HistoryPageResult> {
    return loadHistoryPageCached(inventoryId, params);
}
