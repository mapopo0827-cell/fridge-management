'use client';

import { PrivateLayout } from '@/shared/components/layouts/PrivateLayout';
import { usePrivateLayout } from '@/features/auth/hooks/usePrivateLayout';
import { useInitializeAuth } from '@/features/auth/hooks/useInitializeAuth';
import { AuthGuard } from '@/features/auth/ui/guards/AuthGuard';
import type { AuthUserResponse } from '@/__generated__/model';

interface Props {
    children: React.ReactNode;
    initialUser: AuthUserResponse;
}

export const AuthUserHydration = ({ children, initialUser }: Props) => {
    useInitializeAuth(initialUser);

    const { menuItems, user, onLogout } = usePrivateLayout();

    return (
        <AuthGuard>
            <PrivateLayout menuItems={menuItems} user={user} onLogout={onLogout}>
                {children}
            </PrivateLayout>
        </AuthGuard>
    );
};