import 'server-only';

import { fetchOrThrow } from '../fetch/server-fetch';
import type { ListQuery } from '@/shared/query/list';

export async function getList<T, TSort extends string = string>(
    path: string,
    params: ListQuery<TSort>,
    options?: { revalidate?: number },
): Promise<T> {
    const qs = buildQueryString(params);

    return fetchOrThrow<T>(`${path}${qs}`, {
        next: { revalidate: options?.revalidate ?? 60 },
    });
}

function buildQueryString(params: ListQuery): string {
    const qs = new URLSearchParams();

    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null || value === '') continue;
        qs.set(key, String(value));
    }

    const query = qs.toString();
    return query ? `?${query}` : '';
}
