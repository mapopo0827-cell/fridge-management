import 'server-only';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
import type { InventoryResponse } from '@/__generated__/model';
import { buildInventoryDetailCardViewModel } from '@/features/inventory/assemblers/buildInventoryDetailCardViewModel';
import type { InventoryDetailCardView } from '@/features/inventory/view-models/InventoryDetailCardView';

export async function loadInventoryDetail(inventoryId: string): Promise<InventoryDetailCardView | null> {
    const result = await serverFetch<InventoryResponse>(
        `/inventories/${encodeURIComponent(inventoryId)}`,
        { next: { revalidate: 30 } },
    );
    if (!result.ok) {
        return null;
    }
    return buildInventoryDetailCardViewModel(result.data);
}
