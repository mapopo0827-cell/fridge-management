import 'server-only';
import { coreApi } from './core-api';
import { buildRequestUrl } from './shared/request-context';
import { buildAuthHeaders } from './shared/auth-headers';

const DEFAULT_TIMEOUT_MS = 30000;
const DEFAULT_MAX_RETRIES = 2;

export async function serverApi<T>(path: string, options?: RequestInit & { timeout?: number; maxRetries?: number }) {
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
