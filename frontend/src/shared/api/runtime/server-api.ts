import 'server-only';

import { getServerEnv } from '@/env';
import { getAuthToken } from '@/features/auth/server/cookie/authCookie';
import type { ApiResult } from '@/shared/api/contract';
import { withBearerToken, withJsonHeaders } from '@/shared/api/transport/headers';
import { requestServerHttp } from '@/shared/api/transport/server';

type RuntimeOptions = RequestInit & {
    timeout?: number;
    maxRetries?: number;
};

/**
 * server実行環境向けAPIラッパー
 */
export async function serverApi<T>(
    path: string,
    options?: RuntimeOptions,
): Promise<ApiResult<T>> {
    const { INTERNAL_API_URL } = getServerEnv();
    const token = await getAuthToken();
    const url = `${INTERNAL_API_URL}${path}`;

    return requestServerHttp<T>(url, {
        ...options,
        headers: withBearerToken(token, withJsonHeaders(options?.headers)),
    });
}

/**
 * server実行環境向けmultipart APIラッパー
 */
export async function serverMultipartApi<T>(
    path: string,
    formData: FormData,
    options?: RuntimeOptions,
): Promise<ApiResult<T>> {
    const { INTERNAL_API_URL } = getServerEnv();
    const token = await getAuthToken();
    const url = `${INTERNAL_API_URL}${path}`;

    return requestServerHttp<T>(url, {
        ...options,
        method: options?.method ?? 'POST',
        body: formData,
        headers: withBearerToken(token, {
            Accept: 'application/json',
            ...options?.headers,
        }),
    });
}

/**
 * 成功時のみデータを返す強制取得ラッパー
 */
export async function serverApiOrThrow<T>(
    path: string,
    options?: RuntimeOptions,
): Promise<T> {
    const result = await serverApi<T>(path, options);

    if (!result.ok) {
        throw new Error(result.message);
    }

    return result.data;
}
