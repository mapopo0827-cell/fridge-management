'use client';

import { getClientEnv } from '@/env';
import type { ApiResult } from '@/shared/api/contract';
import { withJsonHeaders } from '@/shared/api/transport/headers';
import { requestClientHttp } from '@/shared/api/transport/client';

type RuntimeOptions = RequestInit & { timeout?: number };

/**
 * client実行環境向けAPIラッパー
 */
export async function clientApi<T>(
    path: string,
    options?: RuntimeOptions,
): Promise<ApiResult<T>> {
    const { BFF_API_PATH } = getClientEnv();

    const normalizedBase = BFF_API_PATH.endsWith('/')
        ? BFF_API_PATH.slice(0, -1)
        : BFF_API_PATH;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const url = `${normalizedBase}${normalizedPath}`;

    return requestClientHttp<T>(url, {
        ...options,
        headers: withJsonHeaders(options?.headers),
    });
}
