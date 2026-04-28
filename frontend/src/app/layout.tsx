import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { Providers } from '@/providers/ProvidersContainer';
import { THEME_COOKIE_KEY, type ThemeMode } from '@/shared/stores/themeStore';
import './globals.css';

export const metadata: Metadata = {
    title: 'Fridge Management',
    description: '食材の在庫管理アプリケーション',
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const cookieStore = await cookies();
    const cookieTheme = cookieStore.get(THEME_COOKIE_KEY)?.value;
    const initialTheme: ThemeMode = cookieTheme === 'dark' ? 'dark' : 'light';

    return (
        <html lang="ja" data-theme={initialTheme} className={initialTheme === 'dark' ? 'dark' : ''}>
            <body>
                <Providers initialTheme={initialTheme}>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
