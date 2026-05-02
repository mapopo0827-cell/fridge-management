import 'server-only';

import { getAuthToken } from '@/features/auth/server/cookie/authCookie';

/**
 * 認証付きリクエストヘッダー生成（server専用）
 */
export async function buildServerAuthHeaders(
    extra?: HeadersInit,
): Promise<HeadersInit> {
    const token = await getAuthToken();

    return {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...extra,
    };
}