import type { ApiResult } from '@/shared/api/contract';
import { isRecord } from '@/shared/utils/guards';

/**
 * APIレスポンスを共通フォーマットへ変換
 */
export function parseHttpResponse<T>(
    res: Response,
    text: string,
): ApiResult<T> {
    const json: unknown = text ? JSON.parse(text) : undefined;

    if (!res.ok) {
        const message =
            isRecord(json) && typeof json.message === 'string'
                ? json.message
                : `API error: ${res.status} ${res.statusText}`;

        const errors =
            isRecord(json) && isRecord(json.errors)
                ? (json.errors as Record<string, string[]>)
                : undefined;

        return { ok: false, status: res.status, message, errors };
    }

    if (isRecord(json) && 'success' in json && 'data' in json) {
        return { ok: true, data: json.data as T };
    }

    if (!text) {
        return { ok: true, data: undefined as T };
    }

    return { ok: true, data: json as T };
}
