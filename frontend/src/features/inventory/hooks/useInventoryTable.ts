'use client';

import { createColumnHelper } from '@tanstack/react-table';
import {
    InventorySort as InventorySortValues,
    type PageInfo,
} from '@/__generated__/model';
import { useInventoryCommands } from '@/features/inventory/hooks/useInventoryCommands';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';
import { useDataTable } from '@/shared/hooks/datatable/useDataTable';

const columnHelper = createColumnHelper<InventoryListItem>();

const columns = [
    columnHelper.accessor(
        'foodName',
        { header: '食材', enableSorting: false },
    ),
    columnHelper.accessor(
        'containerName',
        { header: '保管場所', enableSorting: false },
    ),
    columnHelper.accessor(
        'quantity',
        { header: '数量', enableSorting: true },
    ),
    columnHelper.accessor(
        'expiredAt',
        { id: 'expired_at', header: '賞味期限', enableSorting: true },
    ),
    columnHelper.accessor(
        'expiryStatus',
        { header: '状態', enableSorting: false },
    ),
];

interface UseInventoryTableParams {
    inventories: InventoryListItem[];
    pageInfo: PageInfo;
}

export const useInventoryTable = ({ inventories, pageInfo }: UseInventoryTableParams) => {
    const commands = useInventoryCommands();
    const table = useDataTable({
        data: inventories,
        columns,
        pageInfo,
        allowedSorts: Object.values(InventorySortValues),
    });

    return {
        ...table,
        consume: commands.consume,
        discard: commands.discard,
        expire: commands.expire,
        update: commands.update,
    };
};