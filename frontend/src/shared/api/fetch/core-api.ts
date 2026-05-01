import { withTimeout } from './shared/with-timeout';
import { parseApiResponse } from './shared/parse-api-response';
import type { ApiResult } from '../contract';

const RETRYABLE_STATUS = new Set([502, 503, 504]);

type CoreFetchOptions = {
    url: string;
    method?: string;
    headers?: HeadersInit;
    body?: BodyInit | null;
    timeout: number;
    maxRetries: number;
    credentials?: RequestCredentials;
};

export async function coreApi<T>({
    url,
    method = 'GET',
    headers,
    body,
    timeout,
    maxRetries,
    credentials,
}: CoreFetchOptions): Promise<ApiResult<T>> {
    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await withTimeout(timeout, async (signal) => {
                const res = await fetch(url, {
                    method,
                    headers,
                    body,
                    signal,
                    credentials,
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
