import 'server-only';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
import type { ListInventoryHistories200 } from '@/__generated__/model';
import { buildHistoryListItemViewModel } from '@/features/history/assemblers/buildHistoryListItemViewModel';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';

export async function loadHistoryPage(inventoryId: string): Promise<HistoryListItem[]> {
    const result = await serverFetch<ListInventoryHistories200>(
        `/inventories/${encodeURIComponent(inventoryId)}/histories`,
        { next: { revalidate: 30 } },
    );
    if (!result.ok) {
        return [];
    }
    return buildHistoryListItemViewModel(result.data.items);
}
