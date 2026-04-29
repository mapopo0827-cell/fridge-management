import { redirect } from 'next/navigation';
import { AuthProvider } from '@/features/auth/ui/providers/AuthProvider';
import { AuthenticatedAppShell } from '@/features/auth/ui/layout/AuthenticatedAppShell';
import { loadAuthUser } from '@/features/auth/server/loader';
import { AppRoutePath } from '@/config/routes';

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