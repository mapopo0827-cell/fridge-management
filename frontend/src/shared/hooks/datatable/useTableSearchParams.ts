'use client';

import { useCallback, useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { SortOrder } from '@/__generated__/model';
import type { DataTableQuery } from '@/shared/query/table';

interface UseTableSearchParamsOptions<TSort extends string> {
    allowedSorts: readonly TSort[];
    defaultPage?: number;
    defaultOrder?: SortOrder;
    maxQueryLength?: number;
}

interface UseTableSearchParamsReturn<TSort extends string> {
    params: DataTableQuery<TSort>;
    setParams: (updates: Partial<DataTableQuery<TSort>>) => void;
    setPage: (page: number) => void;
    setSort: (sort?: TSort, order?: SortOrder) => void;
    setQuery: (q?: string) => void;
}

const ORDER_SET = new Set<SortOrder>(['asc', 'desc']);

export function useTableSearchParams<TSort extends string>(
    options: UseTableSearchParamsOptions<TSort>,
): UseTableSearchParamsReturn<TSort> {
    const {
        allowedSorts,
        defaultPage = 1,
        defaultOrder = 'desc',
        maxQueryLength = 100,
    } = options;
    const allowedSortSet = useMemo(
        () => new Set<string>(allowedSorts as readonly string[]),
        [allowedSorts],
    );

    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const params: DataTableQuery<TSort> = useMemo(() => {
        const page = toValidPage(searchParams.get('page') ?? undefined, defaultPage);
        const sort = toValidSort<TSort>(searchParams.get('sort') ?? undefined, allowedSortSet);
        const order = toValidOrder(searchParams.get('order') ?? undefined, defaultOrder);
        const q = toValidQuery(searchParams.get('q') ?? undefined, maxQueryLength);

        return {
            page,
            sort,
            order,
            q,
        };
    }, [searchParams, defaultPage, defaultOrder, maxQueryLength, allowedSortSet]);

    const setParams = useCallback(
        (updates: Partial<DataTableQuery<TSort>>) => {
            const hasPage = Object.prototype.hasOwnProperty.call(updates, 'page');
            const hasSort = Object.prototype.hasOwnProperty.call(updates, 'sort');
            const hasOrder = Object.prototype.hasOwnProperty.call(updates, 'order');
            const hasQuery = Object.prototype.hasOwnProperty.call(updates, 'q');

            const mergedPage =
                hasPage
                    ? toValidPage(updates.page, defaultPage)
                    : params.page;

            const mergedSort =
                hasSort
                    ? toValidSort<TSort>(updates.sort, allowedSortSet)
                    : params.sort;

            const mergedOrder =
                hasOrder
                    ? toValidOrder(updates.order, defaultOrder)
                    : params.order ?? defaultOrder;

            const mergedQuery =
                hasQuery
                    ? toValidQuery(updates.q, maxQueryLength)
                    : params.q;

            const next = new URLSearchParams(searchParams.toString());

            if (mergedPage <= 1) {
                next.delete('page');
            } else {
                next.set('page', String(mergedPage));
            }

            if (!mergedQuery) {
                next.delete('q');
            } else {
                next.set('q', mergedQuery);
            }

            if (!mergedSort) {
                next.delete('sort');
                next.delete('order');
            } else {
                next.set('sort', mergedSort);
                next.set('order', mergedOrder);
            }

            const qs = next.toString();
            router.replace(qs ? `${pathname}?${qs}` : pathname);
        },
        [
            router,
            pathname,
            searchParams,
            params,
            allowedSortSet,
            defaultPage,
            defaultOrder,
            maxQueryLength,
        ],
    );

    const setPage = useCallback(
        (page: number) => {
            setParams({ page });
        },
        [setParams],
    );

    const setSort = useCallback(
        (sort?: TSort, order?: SortOrder) => {
            if (!sort) {
                setParams({ sort: undefined, order: undefined, page: 1 });
                return;
            }
            setParams({ sort, order: order ?? defaultOrder, page: 1 });
        },
        [setParams, defaultOrder],
    );

    const setQuery = useCallback(
        (q?: string) => {
            setParams({ q, page: 1 });
        },
        [setParams],
    );

    return {
        params,
        setParams,
        setPage,
        setSort,
        setQuery,
    };
}

function toValidPage(value: string | number | undefined, fallback: number): number {
    const parsed = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(parsed)) {
        return fallback;
    }
    return Math.max(1, Math.floor(parsed));
}

function toValidOrder(value: string | undefined, fallback: SortOrder): SortOrder {
    if (value && ORDER_SET.has(value as SortOrder)) {
        return value as SortOrder;
    }
    return fallback;
}

function toValidQuery(value: string | undefined, maxQueryLength: number): string | undefined {
    if (!value) {
        return undefined;
    }
    const normalized = value.trim();
    if (!normalized) {
        return undefined;
    }
    return normalized.slice(0, maxQueryLength);
}

function toValidSort<TSort extends string>(
    value: string | undefined,
    allowedSortSet: ReadonlySet<string>,
): TSort | undefined {
    if (!value) {
        return undefined;
    }
    return allowedSortSet.has(value)
        ? (value as TSort)
        : undefined;
}