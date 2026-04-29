'use client';

import { PrivateLayout } from '@/shared/components/layouts/PrivateLayout';
import { usePrivateLayout } from '@/features/auth/hooks/usePrivateLayout';

interface Props {
    children: React.ReactNode;
}

export const AuthenticatedAppShell = ({ children }: Props) => {
    const { menuItems, user, onLogout } = usePrivateLayout();

    return (
        <PrivateLayout menuItems={menuItems} user={user} onLogout={onLogout}>
            {children}
        </PrivateLayout>
    );
};