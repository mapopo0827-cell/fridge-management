'use client';

import { createColumnHelper } from '@tanstack/react-table';
import {
    InventorySort as InventorySortValues,
    type PageInfo,
} from '@/__generated__/model';
import type { DashboardExpiringItemView } from '@/features/dashboard/view-models/DashboardExpiringItemView';
import { useDataTable } from '@/shared/hooks/datatable/useDataTable';

const columnHelper = createColumnHelper<DashboardExpiringItemView>();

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
        'daysRemaining',
        { header: '残日数', enableSorting: false },
    ),
    columnHelper.accessor(
        'expiredAt',
        { id: 'expired_at', header: '賞味期限', enableSorting: true },
    ),
];

interface UseDashboardTableParams {
    items: DashboardExpiringItemView[];
    pageInfo: PageInfo;
}

export const useDashboardTable = ({ items, pageInfo }: UseDashboardTableParams) => {
    return useDataTable({
        data: items,
        columns,
        pageInfo,
        allowedSorts: Object.values(InventorySortValues),
    });
};
