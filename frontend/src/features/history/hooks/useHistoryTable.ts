'use client';

import { createColumnHelper } from '@tanstack/react-table';
import {
    InventoryHistorySort,
    type PageInfo,
} from '@/__generated__/model';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';
import { useDataTable } from '@/shared/hooks/datatable/useDataTable';

const columnHelper = createColumnHelper<HistoryListItem>();

const columns = [
    columnHelper.accessor(
        'eventTypeLabel',
        { id: 'event_type', header: 'イベント', enableSorting: true },
    ),
    columnHelper.accessor(
        'createdAt',
        { id: 'created_at', header: '日時', enableSorting: true },
    ),
    columnHelper.accessor(
        'operatedBy',
        { header: '操作ユーザー', enableSorting: false },
    ),
];

interface UseHistoryTableParams {
    histories: HistoryListItem[];
    pageInfo: PageInfo;
}

export const useHistoryTable = ({ histories, pageInfo }: UseHistoryTableParams) => {
    return useDataTable({
        data: histories,
        columns,
        pageInfo,
        allowedSorts: Object.values(InventoryHistorySort),
    });
};
