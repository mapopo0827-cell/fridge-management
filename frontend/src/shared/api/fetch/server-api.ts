import 'server-only';
import { coreApi } from './core-api';
import { buildServerRequestUrl } from './server/request-url';
import { buildServerAuthHeaders } from './server/auth-headers';
import type { ApiResult } from '../contract';

const DEFAULT_TIMEOUT_MS = 30000;
const DEFAULT_MAX_RETRIES = 2;

type JsonObject = object;
type JsonArray = unknown[];
type ServerApiBody = BodyInit | JsonObject | JsonArray | null | undefined;

export type ServerApiOptions<TBody = ServerApiBody> =
    Omit<RequestInit, 'body'> & {
        body?: TBody;
        timeout?: number;
        maxRetries?: number;
    };

function isBodyInitValue(value: unknown): value is BodyInit {
    if (typeof value === 'string') {
        return true;
    }

    if (value instanceof Blob || value instanceof FormData || value instanceof URLSearchParams) {
        return true;
    }

    if (value instanceof ArrayBuffer || ArrayBuffer.isView(value)) {
        return true;
    }

    if (typeof ReadableStream !== 'undefined' && value instanceof ReadableStream) {
        return true;
    }

    return false;
}

function isPlainObject(value: unknown): value is JsonObject {
    if (!value || typeof value !== 'object') {
        return false;
    }

    const proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
}

function toHeaderRecord(headers?: HeadersInit): Record<string, string> {
    if (!headers) {
        return {};
    }

    if (headers instanceof Headers) {
        return Object.fromEntries(headers.entries());
    }

    if (Array.isArray(headers)) {
        return Object.fromEntries(headers);
    }

    return { ...headers };
}

function hasContentType(headers?: HeadersInit): boolean {
    return Object.keys(toHeaderRecord(headers)).some(
        (key) => key.toLowerCase() === 'content-type',
    );
}

function normalizeBody(body: unknown):
    | { ok: true; body?: BodyInit | null; isJson: boolean }
    | { ok: false; message: string } {
    if (body === undefined || body === null) {
        return { ok: true, body: body ?? null, isJson: false };
    }

    if (isBodyInitValue(body)) {
        return { ok: true, body, isJson: false };
    }

    if (Array.isArray(body) || isPlainObject(body)) {
        return {
            ok: true,
            body: JSON.stringify(body),
            isJson: true,
        };
    }

    return {
        ok: false,
        message: 'Unsupported request body type. Pass a plain object/array or BodyInit.',
    };
}

export async function serverApi<T>(
    path: string,
    options?: ServerApiOptions,
): Promise<ApiResult<T>> {
    const url = buildServerRequestUrl(path);

    const normalizedBody = normalizeBody(options?.body);
    if (!normalizedBody.ok) {
        return {
            ok: false,
            status: 0,
            message: normalizedBody.message,
        };
    }

    const headersSeed: Record<string, string> = {
        Accept: 'application/json',
        ...toHeaderRecord(options?.headers),
    };

    if (normalizedBody.isJson && !hasContentType(options?.headers)) {
        headersSeed['Content-Type'] = 'application/json';
    }

    const headers = await buildServerAuthHeaders(headersSeed);

    return coreApi<T>({
        url,
        method: options?.method,
        headers,
        body: normalizedBody.body,
        timeout: options?.timeout ?? DEFAULT_TIMEOUT_MS,
        maxRetries: options?.method === 'GET' ? options?.maxRetries ?? DEFAULT_MAX_RETRIES : 0,
    });
}

export async function serverApiOrThrow<T>(
    path: string,
    options?: ServerApiOptions,
): Promise<T> {
    const result: ApiResult<T> = await serverApi<T>(path, options);

    if (result.ok) {
        return result.data;
    }

    throw new Error(result.message);
}
