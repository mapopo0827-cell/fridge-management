'use server';

import { revalidatePath } from 'next/cache';
import type { ActionResult } from './type';
import type { ApiResult } from '@/shared/api';

type RevalidateTarget =
    | string
    | { path: string; type?: 'page' | 'layout' };

type RunServerActionOptions = {
    revalidate?: RevalidateTarget[];
};

export async function runServerAction<T>(
    fetcher: () => Promise<ApiResult<T>>,
    options?: RunServerActionOptions,
): Promise<ActionResult<T>> {
    const result = await fetcher();

    if (result.ok && options?.revalidate) {
        for (const target of options.revalidate) {
            if (typeof target === 'string') {
                revalidatePath(target);
            } else {
                revalidatePath(target.path, target.type);
            }
        }
    }

    return toActionResult(result);
}

function toActionResult<T>(res: ApiResult<T>): ActionResult<T> {
    if (!res.ok) {
        const messages: string[] = [];

        if (res.errors) {
            for (const fieldErrors of Object.values(res.errors)) {
                messages.push(...fieldErrors);
            }
        }

        if (messages.length === 0) {
            messages.push(res.message);
        }

        return { ok: false, status: res.status, messages };
    }

    return { ok: true, data: res.data };
}