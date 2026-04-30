'use client';

import { createColumnHelper } from '@tanstack/react-table';
import {
    ContainerSort as ContainerSortValues,
    type PageInfo,
} from '@/__generated__/model';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import { useDataTable } from '@/shared/hooks/datatable/useDataTable';

const columnHelper = createColumnHelper<ContainerListItem>();

const columns = [
    columnHelper.accessor(
        'name',
        { header: '名称', enableSorting: true },
    ),
    columnHelper.accessor(
        'typeLabel',
        { header: '種別', enableSorting: false },
    ),
    columnHelper.accessor(
        'createdAt',
        { id: 'created_at', header: '登録日', enableSorting: true },
    ),
];

interface UseContainerTableParams {
    containers: ContainerListItem[];
    pageInfo: PageInfo;
}

export const useContainerTable = ({ containers, pageInfo }: UseContainerTableParams) => {
    return useDataTable({
        data: containers,
        columns,
        pageInfo,
        allowedSorts: Object.values(ContainerSortValues),
    });
};