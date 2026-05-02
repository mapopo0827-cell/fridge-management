import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AppRoutePath } from '@/config/routes';
import { AUTH_COOKIE_NAME } from '@/features/auth/server/cookie/authCookie';

const PUBLIC_ONLY_PATHS = [
    AppRoutePath.Login,
    AppRoutePath.RegisterEmail,
    AppRoutePath.RegisterVerify,
    AppRoutePath.RegisterPassword,
    AppRoutePath.PasswordResetRequest,
    AppRoutePath.PasswordResetExecute,
] as const;

const IGNORED_PREFIXES = ['/_next', '/api', '/favicon.ico'] as const;

export function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    // 除外
    if (IGNORED_PREFIXES.some(p => pathname.startsWith(p))) {
        return NextResponse.next();
    }

    const token = req.cookies.get(AUTH_COOKIE_NAME)?.value;
    const isAuthenticated = Boolean(token);

    const isPublicOnly = PUBLIC_ONLY_PATHS.some(
        path => pathname === path || pathname.startsWith(`${path}/`)
    );

    // 未ログイン → すべてLoginへ
    if (!isAuthenticated && !isPublicOnly) {
        return NextResponse.redirect(new URL(AppRoutePath.Login, req.url));
    }

    // ログイン済み → Login系に入れない
    if (isAuthenticated && isPublicOnly) {
        return NextResponse.redirect(new URL(AppRoutePath.Dashboard, req.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next|favicon.ico).*)'],
};
