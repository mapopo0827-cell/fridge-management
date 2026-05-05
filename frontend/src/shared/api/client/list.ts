import 'server-only';

import { serverApiOrThrow } from '../fetch/server-api';
import type { ListQuery } from '@/shared/query/list';
import type { CacheTag } from '@/shared/cache/types';

/**
 * 一覧取得APIラッパー
 */
export async function getList<T, TSort extends string = string>(
    path: string,
    params: ListQuery<TSort>,
    options?: {
        revalidate?: number;
        tags?: readonly CacheTag[];
    },
): Promise<T> {
    const qs = buildQueryString(params);

    return serverApiOrThrow<T>(`${path}${qs}`, {
        next: {
            revalidate: options?.revalidate ?? 60,
            tags: options?.tags ? [...options.tags] : [],
        },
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
