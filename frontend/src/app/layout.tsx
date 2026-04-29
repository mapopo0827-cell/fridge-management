import type { Metadata } from 'next';
import { Providers } from '@/providers/ProvidersContainer';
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
    return (
        <html lang="ja">
            <body>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
