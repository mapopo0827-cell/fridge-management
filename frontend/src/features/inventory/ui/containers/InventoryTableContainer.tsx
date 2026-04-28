import 'server-only';

import type { InventoryListQuery } from '@/features/inventory/server/loaders/loader';
import { loadInventoryPage } from '@/features/inventory/server/loaders/loader';
import { InventoryTableClient } from '@/features/inventory/ui/components/InventoryTableClient';

interface Props {
    query: InventoryListQuery;
}

export const InventoryTableContainer = async ({ query }: Props) => {
    const page = await loadInventoryPage(query);

    return (
        <InventoryTableClient
            inventories={page.inventories}
            pageInfo={page.pageInfo}
        />
    );
};
