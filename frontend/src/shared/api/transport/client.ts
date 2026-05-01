import type { ApiResult } from '@/shared/api/contract';
import { parseHttpResponse } from '@/shared/api/transport/parse';
import { withHttpTimeout } from '@/shared/api/transport/timeout';

const DEFAULT_TIMEOUT_MS = 30_000;

type HttpOptions = RequestInit & { timeout?: number };

/**
 * browser向け純粋HTTPトランスポート
 */
export async function requestClientHttp<T>(
    url: string,
    options?: HttpOptions,
): Promise<ApiResult<T>> {
    const timeout = options?.timeout ?? DEFAULT_TIMEOUT_MS;

    try {
        return await withHttpTimeout(timeout, async (signal) => {
            const res = await fetch(url, {
                ...options,
                signal,
            });

            const text = await res.text();
            return parseHttpResponse<T>(res, text);
        });
    } catch (error) {
        return {
            ok: false,
            status: 0,
            message: error instanceof Error ? error.message : 'Network error',
        };
    }
}
