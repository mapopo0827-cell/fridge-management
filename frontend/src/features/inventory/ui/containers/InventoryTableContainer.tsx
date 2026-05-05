import 'server-only';

import type { ListContainers200 } from '@/__generated__/model';
import { serverApiOrThrow } from '@/shared/api/fetch/server-api';
import { containerCache } from '@/shared/cache/container';
import type { InventoryListQuery } from '@/features/inventory/server/loaders/loader';
import { loadInventoryPage } from '@/features/inventory/server/loaders/loader';
import { InventoryTableClient } from '@/features/inventory/ui/components/InventoryTableClient';

interface Props {
    query: InventoryListQuery;
}

export const InventoryTableContainer = async ({ query }: Props) => {
    const [page, containerData] = await Promise.all([
        loadInventoryPage(query),
        serverApiOrThrow<ListContainers200>('/containers?page=1&perPage=100', {
            next: {
                revalidate: 60,
                tags: [
                    containerCache.list,
                ],
            },
        }),
    ]);

    const containerOptions = containerData.items.map((container) => ({
        label: container.name,
        value: container.id,
    }));

    return (
        <InventoryTableClient
            inventories={page.inventories}
            pageInfo={page.pageInfo}
            containerOptions={containerOptions}
        />
    );
};
