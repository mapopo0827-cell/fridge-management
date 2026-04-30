'use client';

import { createColumnHelper } from '@tanstack/react-table';
import {
    FoodSort as FoodSortValues,
    type PageInfo,
} from '@/__generated__/model';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import { useDataTable } from '@/shared/hooks/datatable/useDataTable';

const columnHelper = createColumnHelper<FoodListItem>();

const columns = [
    columnHelper.accessor(
        'name',
        { header: '名称', enableSorting: true },
    ),
    columnHelper.accessor(
        'categoryName',
        { header: 'カテゴリ', enableSorting: false },
    ),
    columnHelper.accessor(
        'createdAt',
        { id: 'created_at', header: '登録日', enableSorting: true },
    ),
];

interface UseFoodTableParams {
    foods: FoodListItem[];
    pageInfo: PageInfo;
}

export const useFoodTable = ({ foods, pageInfo }: UseFoodTableParams) => {
    return useDataTable({
        data: foods,
        columns,
        pageInfo,
        allowedSorts: Object.values(FoodSortValues),
    });
};