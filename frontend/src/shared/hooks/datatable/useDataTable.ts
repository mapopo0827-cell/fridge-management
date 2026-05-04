/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useCallback, useMemo } from 'react';
import {
    getCoreRowModel,
    getSortedRowModel,
    useReactTable,
    type ColumnDef,
    type OnChangeFn,
    type PaginationState,
    type SortingState,
    type Table,
} from '@tanstack/react-table';
import type { PageInfo } from '@/__generated__/model';
import { SortOrder } from '@/__generated__/model';
import { useTableSearchParams } from '@/shared/hooks/datatable/useTableSearchParams';
import type { DataTableQuery } from '@/shared/query/table';

interface UseDataTableOptions<TData> {
    data: TData[];
    columns: ColumnDef<TData, any>[];
    pageInfo: PageInfo;
    allowedSorts: readonly string[];
    defaultOrder?: SortOrder;
    queryMaxLength?: number;
}

interface UseDataTableResult<TData> {
    table: Table<TData>;
    params: DataTableQuery<string>;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    onPageChange: (page: number) => void;
}

export function useDataTable<TData>({
    data,
    columns,
    pageInfo,
    allowedSorts,
    defaultOrder = 'desc',
    queryMaxLength = 100,
}: UseDataTableOptions<TData>): UseDataTableResult<TData> {

    const { params, setPage, setQuery, setSort } = useTableSearchParams<string>({
        allowedSorts,
        defaultOrder,
        maxQueryLength: queryMaxLength,
    });

    const allowedSortSet = useMemo(
        () => new Set(allowedSorts),
        [allowedSorts],
    );

    const sorting = useMemo<SortingState>(() => {
        if (!params.sort) return [];
        return [{
            id: params.sort,
            desc: (params.order ?? defaultOrder) === 'desc',
        }];
    }, [params.sort, params.order, defaultOrder]);

    const pagination = useMemo<PaginationState>(() => ({
        pageIndex: Math.max(params.page - 1, 0),
        pageSize: pageInfo.perPage,
    }), [params.page, pageInfo.perPage]);

    const globalFilter = params.q ?? '';

    const onSortingChange: OnChangeFn<SortingState> = useCallback(
        (updater) => {
            const next = typeof updater === 'function' ? updater(sorting) : updater;
            const primary = next[0];

            if (!primary) {
                setSort(undefined);
                return;
            }

            if (!allowedSortSet.has(primary.id)) {
                setSort(undefined);
                return;
            }

            setSort(primary.id, primary.desc ? 'desc' : 'asc');
        },
        [sorting, allowedSortSet, setSort],
    );

    const onPaginationChange: OnChangeFn<PaginationState> = useCallback(
        (updater) => {
            const next = typeof updater === 'function' ? updater(pagination) : updater;
            setPage(next.pageIndex + 1);
        },
        [pagination, setPage],
    );

    const onGlobalFilterChange: OnChangeFn<string> = useCallback(
        (updater) => {
            const next = typeof updater === 'function' ? updater(globalFilter) : updater;
            setQuery(next || undefined);
        },
        [globalFilter, setQuery],
    );

    const table = useReactTable({
        data,
        columns,
        state: {
            sorting,
            pagination,
            globalFilter,
        },
        onSortingChange,
        onPaginationChange,
        onGlobalFilterChange,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        manualSorting: true,
        manualPagination: true,
        manualFiltering: true,
    });

    return {
        table,
        params,
        searchQuery: globalFilter,
        onSearchChange: setQuery,
        onPageChange: setPage,
    };
}
