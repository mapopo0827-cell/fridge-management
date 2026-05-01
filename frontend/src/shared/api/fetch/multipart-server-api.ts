import 'server-only';

import { coreApi } from './core-api';
import { buildRequestUrl } from './shared/request-context';
import { buildAuthHeaders } from './shared/auth-headers';
import type { ApiResult } from '../contract';

const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_RETRIES = 2;

/**
 * multipart/form-data 用Server API
 */
export async function multipartServerApi<T>(
    path: string,
    formData: FormData,
    options?: RequestInit & { timeout?: number; maxRetries?: number },
): Promise<ApiResult<T>> {
    const url = buildRequestUrl(path);

    const headers = await buildAuthHeaders({
        Accept: 'application/json',
        ...options?.headers,
    });

    return coreApi<T>({
        url,
        method: options?.method ?? 'POST',
        headers,
        body: formData,
        timeout: options?.timeout ?? DEFAULT_TIMEOUT_MS,
        maxRetries: options?.maxRetries ?? DEFAULT_MAX_RETRIES,
    });
}
