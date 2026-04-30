import { getAuthToken } from '@/features/auth/server/cookie/authCookie';

/**
 * 認証付きリクエストヘッダー生成
 */
export async function buildAuthHeaders(
    extra?: HeadersInit,
): Promise<HeadersInit> {
    const token = await getAuthToken();

    return {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...extra,
    };
}
