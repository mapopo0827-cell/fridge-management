import 'server-only';

import type { ApiResult } from '../contract';
import { buildRequestUrl } from './shared/request-context';
import { buildAuthHeaders } from './shared/auth-headers';
import { withTimeout } from './shared/with-timeout';
import { parseApiResponse } from './shared/parse-api-response';

const DEFAULT_TIMEOUT_MS = 30_000;

/**
 * multipart/form-data 用Server API
 */
export async function multipartServerApi<T>(
    path: string,
    formData: FormData,
    options?: RequestInit & { timeout?: number },
): Promise<ApiResult<T>> {
    const timeout = options?.timeout ?? DEFAULT_TIMEOUT_MS;
    const url = buildRequestUrl(path);

    const headers = await buildAuthHeaders({
        Accept: 'application/json',
        ...options?.headers,
    });

    return withTimeout(timeout, async (signal) => {
        const res = await fetch(url, {
            ...options,
            method: options?.method ?? 'POST',
            body: formData,
            headers,
            signal,
        });

        const text = await res.text();
        return parseApiResponse<T>(res, text);
    });
}
