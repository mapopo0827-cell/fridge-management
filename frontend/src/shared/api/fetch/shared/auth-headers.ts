import { getAuthToken } from '@/features/auth/server/authCookie';

export async function buildAuthHeaders(
    extra?: HeadersInit,
): Promise<HeadersInit> {
    const token = await getAuthToken();

    return {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...extra,
    };
}