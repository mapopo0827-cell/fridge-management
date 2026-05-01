import { coreApi } from './core-api';
import { buildRequestUrl } from './shared/request-context';

const DEFAULT_TIMEOUT_MS = 30000;
const DEFAULT_MAX_RETRIES = 2;

export async function clientApi<T>(path: string, options?: RequestInit & { timeout?: number; maxRetries?: number }) {
    const url = buildRequestUrl(path);

    return coreApi<T>({
        url,
        method: options?.method,
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            ...options?.headers,
        },
        body: options?.body,
        timeout: options?.timeout ?? DEFAULT_TIMEOUT_MS,
        maxRetries: options?.method === 'GET' ? options?.maxRetries ?? DEFAULT_MAX_RETRIES : 0,
        credentials: 'include',
    });
}
