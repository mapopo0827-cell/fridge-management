'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { AppRoutePath } from '@/config/routes';
import { useAuth } from '@/features/auth/hooks/useAuth';

interface Props {
    children: React.ReactNode;
}

export const AuthGuard = ({ children }: Props) => {
    const router = useRouter();
    const { isInitializing, isAuthenticated } = useAuth();

    useEffect(() => {
        if (isInitializing) {
            return;
        }

        if (!isAuthenticated) {
            router.replace(AppRoutePath.Login);
        }
    }, [isAuthenticated, isInitializing, router]);

    if (isInitializing || !isAuthenticated) {
        return null;
    }

    return <>{children}</>;
};
