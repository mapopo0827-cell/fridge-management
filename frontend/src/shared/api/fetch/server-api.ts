import 'server-only';
import { coreApi } from './core-api';
import { buildRequestUrl } from './shared/request-context';
import { buildAuthHeaders } from './shared/auth-headers';
import type { ApiResult } from '../contract';

const DEFAULT_TIMEOUT_MS = 30000;
const DEFAULT_MAX_RETRIES = 2;

export async function serverApi<T>(
    path: string,
    options?: RequestInit & { timeout?: number; maxRetries?: number }
) {
    const url = buildRequestUrl(path);

    const headers = await buildAuthHeaders({
        'Content-Type': 'application/json',
        Accept: 'application/json',
        ...options?.headers,
    });

    return coreApi<T>({
        url,
        method: options?.method,
        headers,
        body: options?.body,
        timeout: options?.timeout ?? DEFAULT_TIMEOUT_MS,
        maxRetries: options?.method === 'GET' ? options?.maxRetries ?? DEFAULT_MAX_RETRIES : 0,
    });
}

export async function serverApiOrThrow<T>(
    path: string,
    options?: RequestInit & { timeout?: number; maxRetries?: number },
): Promise<T> {
    const result: ApiResult<T> = await serverApi<T>(path, options);

    if (result.ok) {
        return result.data;
    }

    throw new Error(result.message);
}
