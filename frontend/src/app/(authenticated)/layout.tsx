import { redirect } from 'next/navigation';
import { AuthProvider } from '@/providers/AuthProvider';
import { AuthenticatedAppShell } from '@/features/auth/ui/layout/AuthenticatedAppShell';
import { loadAuthUser } from '@/features/auth/server/loaders/loader';
import { AppRoutePath } from '@/config/routes';

/**
 * 認証必須レイアウト
 * 未認証の場合はログインへリダイレクト
 */
export default async function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await loadAuthUser();

    if (!user) {
        redirect(AppRoutePath.Login);
    }

    return (
        <AuthProvider user={user}>
            <AuthenticatedAppShell>{children}</AuthenticatedAppShell>
        </AuthProvider>
    );
}
