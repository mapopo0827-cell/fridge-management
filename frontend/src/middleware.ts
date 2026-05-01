import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AppRoutePath } from '@/config/routes';
import { AUTH_COOKIE_NAME } from '@/features/auth/server/cookie/authCookie';

/**
 * 認証不要でアクセス可能なパス
 */
const PUBLIC_PATHS = [
    '/',
    AppRoutePath.Login,
    AppRoutePath.RegisterEmail,
    AppRoutePath.RegisterVerify,
    AppRoutePath.RegisterPassword,
    AppRoutePath.PasswordResetExecute,
] as const;

/**
 * middleware の対象外とするパスプレフィックス
 */
const IGNORED_PREFIXES = ['/_next', '/api', '/favicon.ico'] as const;

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const isIgnoredPath = IGNORED_PREFIXES.some((prefix) => pathname.startsWith(prefix));
    if (isIgnoredPath) {
        return NextResponse.next();
    }

    // 共通関数はサーバーコンポーネントから呼び出すため、ここでは直接クッキーを読み取る
    const token = req.cookies.get(AUTH_COOKIE_NAME)?.value;

    const isAuthenticated = Boolean(token);
    const isPublicPath = PUBLIC_PATHS.some(
        (path) => pathname === path || pathname.startsWith(`${path}/`),
    );

    // 未認証で保護ページにアクセスした場合
    if (!isAuthenticated && !isPublicPath) {
        return NextResponse.redirect(new URL(AppRoutePath.Login, req.url));
    }

    // 認証済みでログインページにアクセスした場合
    if (isAuthenticated && isPublicPath) {
        return NextResponse.redirect(new URL(AppRoutePath.Dashboard, req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/((?!api|_next|favicon.ico).*)',
    ],
};
