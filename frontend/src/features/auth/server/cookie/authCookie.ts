import 'server-only';

import { cookies } from 'next/headers';
import { isProduction } from '@/env';

export const AUTH_COOKIE_NAME = 'auth-token';

export async function setAuthCookie(token: string) {
    const cookieStore = await cookies();
    cookieStore.set(AUTH_COOKIE_NAME, token, {
        httpOnly: true, // クライアント JavaScript からはアクセス不可
        secure: isProduction, // 本番環境では HTTPS 通信でのみ送信
        sameSite: 'lax', // CSRF 対策、必要に応じて 'strict' に変更も検討
        path: '/', // サイト全体で有効
        maxAge: 60 * 60 * 24, // 1日で期限切れ
    });
}

export async function clearAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(AUTH_COOKIE_NAME);
}

export async function getAuthToken(): Promise<string | null> {
    const cookieStore = await cookies();

    return cookieStore.get(AUTH_COOKIE_NAME)?.value ?? null;
}