import 'server-only';

import type { ApiResult } from '../type';
import { buildRequestUrl } from './shared/request-context';
import { buildAuthHeaders } from './shared/auth-headers';
import { withTimeout } from './shared/with-timeout';
import { parseApiResponse } from './shared/parse-api-response';

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_RETRIES = 2;
const RETRYABLE_STATUS = new Set([502, 503, 504]);

/**
 * サーバーAPI呼び出し
 */
export async function serverApi<T>(
    path: string,
    options?: RequestInit & { timeout?: number; maxRetries?: number },
): Promise<ApiResult<T>> {
    const timeout = options?.timeout ?? DEFAULT_TIMEOUT_MS;
    const method = options?.method ?? 'GET';
    const maxRetries =
        method === 'GET' ? options?.maxRetries ?? DEFAULT_MAX_RETRIES : 0;

    const url = buildRequestUrl(path);

    const headers = await buildAuthHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options?.headers,
    });

    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await withTimeout(timeout, async (signal) => {
                const res = await fetch(url, {
                    ...options,
                    headers,
                    signal,
                });

                const text = await res.text();

                if (RETRYABLE_STATUS.has(res.status) && attempt < maxRetries) {
                    throw new Error(`Retry ${res.status}`);
                }

                return parseApiResponse<T>(res, text);
            });
        } catch (err) {
            lastError = err;
        }
    }

    return {
        ok: false,
        status: 0,
        message:
            lastError instanceof Error
                ? lastError.message
                : 'Network error',
    };
}

/**
 * 成功時のみデータを返す強制取得ラッパー
 */
export async function serverApiOrThrow<T>(
    path: string,
    options?: RequestInit & { timeout?: number; maxRetries?: number },
): Promise<T> {
    const result = await serverApi<T>(path, options);

    if (!result.ok) {
        throw new Error(result.message);
    }

    return result.data;
}
