'use client';

import type { PageInfo } from '@/__generated__/model';
import { useInventoryTable } from '@/features/inventory/hooks/useInventoryTable';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';
import { InventoryTableView } from '@/features/inventory/ui/views/InventoryTableView';

interface Props {
    inventories: InventoryListItem[];
    pageInfo: PageInfo;
}

export const InventoryTableClient = ({ inventories, pageInfo }: Props) => {
    const table = useInventoryTable({ inventories, pageInfo });

    return (
        <InventoryTableView
            table={table.table}
            onConsume={table.consume}
            onDiscard={table.discard}
            onExpire={table.expire}
            searchQuery={table.searchQuery}
            onSearchChange={table.onSearchChange}
            pageInfo={pageInfo}
            onPageChange={table.onPageChange}
        />
    );
};
