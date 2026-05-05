'use server';

import { revalidateTag } from 'next/cache';
import type { ActionResult } from './type';
import type { ApiResult } from '@/shared/api';
import type { CacheTag } from '@/shared/cache/types';

type Options = {
    revalidate?: readonly CacheTag[];
};

export async function runServerAction<T>(
    fetcher: () => Promise<ApiResult<T>>,
    options?: Options,
): Promise<ActionResult<T>> {
    let result: ApiResult<T>;

    try {
        result = await fetcher();
    } catch {
        return {
            ok: false,
            status: 500,
            messages: ['Unexpected server error'],
        };
    }

    if (result.ok && options?.revalidate) {
        for (const tag of options.revalidate) {
            revalidateTag(tag, 'default');
        }
    }

    return toActionResult(result);
}

function toActionResult<T>(res: ApiResult<T>): ActionResult<T> {
    if (!res.ok) {
        const messages: string[] = [];

        if (res.errors && typeof res.errors === 'object') {
            for (const fieldErrors of Object.values(res.errors)) {
                if (Array.isArray(fieldErrors)) {
                    messages.push(...fieldErrors);
                }
            }
        }

        if (messages.length === 0) {
            messages.push(res.message ?? 'Unexpected error');
        }

        return {
            ok: false,
            status: res.status,
            messages,
        };
    }

    return {
        ok: true,
        data: res.data,
    };
}
