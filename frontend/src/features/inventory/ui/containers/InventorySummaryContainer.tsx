import 'server-only';

import type { InventoryListQuery } from '@/features/inventory/server/loaders/loader';
import { loadInventoryPage } from '@/features/inventory/server/loaders/loader';
import { InventoryStatsCard } from '@/features/inventory/ui/components/InventoryStatsCard';

interface Props {
    query: InventoryListQuery;
}

export const InventorySummaryContainer = async ({ query }: Props) => {
    const page = await loadInventoryPage(query);

    return (
        <InventoryStatsCard
            view={{
                totalCount: page.totalCount,
                expiringCount: page.expiringCount,
                expiredCount: page.expiredCount,
            }}
        />
    );
};