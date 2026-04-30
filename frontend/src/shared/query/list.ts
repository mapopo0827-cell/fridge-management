import type { RawSearchParams } from '@/shared/types/searchParams';
import { SortOrder } from '@/__generated__/model';

export interface ListQuery<TSort extends string = string> {
    page?: number;
    q?: string;
    sort?: TSort;
    order?: SortOrder;
}

/**
 * URLクエリパラメータを一覧検索用クエリへ変換
 */
export function parseListQuery<TSort extends string>(
    raw: RawSearchParams,
    allowedSorts?: readonly TSort[],
): ListQuery<TSort> {
    const result: ListQuery<TSort> = {};

    const allowedSortSet = allowedSorts
        ? new Set<string>(allowedSorts as readonly string[])
        : undefined;

    const page = getFirstValue(raw.page);
    if (page) {
        const n = Number(page);
        if (Number.isFinite(n) && n >= 1) result.page = n;
    }

    const q = getFirstValue(raw.q);
    if (q) result.q = q;

    const sort = getFirstValue(raw.sort);
    if (sort && (!allowedSortSet || allowedSortSet.has(sort))) {
        result.sort = sort as TSort;
    }

    const order = getFirstValue(raw.order);
    if (order === 'asc' || order === 'desc') {
        result.order = order satisfies SortOrder;
    }

    return result;
}

/**
 * クエリパラメータの先頭要素を取得
 */
export function getFirstValue(value: string | string[] | undefined): string | undefined {
    return Array.isArray(value) ? value[0] : value;
}
