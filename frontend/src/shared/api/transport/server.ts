import type { ApiResult } from '@/shared/api/contract';
import { parseHttpResponse } from '@/shared/api/transport/parse';
import { withHttpTimeout } from '@/shared/api/transport/timeout';

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_RETRIES = 2;
const DEFAULT_RETRYABLE_STATUS = new Set([502, 503, 504]);

type HttpOptions = RequestInit & {
    timeout?: number;
    maxRetries?: number;
    retryableStatus?: Set<number>;
};

/**
 * server向け純粋HTTPトランスポート
 */
export async function requestServerHttp<T>(
    url: string,
    options?: HttpOptions,
): Promise<ApiResult<T>> {
    const timeout = options?.timeout ?? DEFAULT_TIMEOUT_MS;
    const method = options?.method ?? 'GET';
    const maxRetries =
        method === 'GET' ? options?.maxRetries ?? DEFAULT_MAX_RETRIES : 0;
    const retryableStatus = options?.retryableStatus ?? DEFAULT_RETRYABLE_STATUS;

    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await withHttpTimeout(timeout, async (signal) => {
                const res = await fetch(url, {
                    ...options,
                    signal,
                });

                const text = await res.text();

                if (retryableStatus.has(res.status) && attempt < maxRetries) {
                    throw new Error(`Retry ${res.status}`);
                }

                return parseHttpResponse<T>(res, text);
            });
        } catch (error) {
            lastError = error;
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
