import { redirect } from 'next/navigation';
import { AuthUserHydration } from '@/features/auth/ui/layout/AuthUserHydration';
import { loadAuthUser } from '@/features/auth/server/loader';
import { AppRoutePath } from '@/config/routes';

export default async function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const user = await loadAuthUser();

    if (!user) {
        null;
    }

    return (
        <AuthUserHydration initialUser={user}>
            {children}
        </AuthUserHydration>
    );
}