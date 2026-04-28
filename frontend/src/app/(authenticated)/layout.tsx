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

    // 未認証ならログイン画面へ
    if (!user) {
        redirect(AppRoutePath.Login);
    }

    return (
        <AuthUserHydration initialUser={user}>
            {children}
        </AuthUserHydration>
    );
}