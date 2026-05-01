import 'server-only';

import type { ApiResult } from '@/shared/api/contract';
import { serverApi } from '../fetch/server-api';
import type { ListQuery } from '@/shared/query/list';

/**
 * 一覧取得APIラッパー
 */
export async function getList<T, TSort extends string = string>(
    path: string,
    params: ListQuery<TSort>,
    options?: { revalidate?: number },
): Promise<ApiResult<T>> {
    const qs = buildQueryString(params);

    return serverApi<T>(`${path}${qs}`, {
        next: { revalidate: options?.revalidate ?? 60 },
    });
}

/**
 * クエリストリング生成
 */
function buildQueryString(params: ListQuery): string {
    const qs = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null || value === '') continue;
        qs.set(key, String(value));
    }

    const query = qs.toString();
    return query ? `?${query}` : '';
}
