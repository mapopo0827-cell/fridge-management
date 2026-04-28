'use client';

import { useTransition } from 'react';
import {
    authStore,
    selectAuthIsAuthenticated,
    selectAuthIsInitializing,
    selectAuthUser,
} from '@/features/auth/stores/authStore';
import { logoutAction } from '@/features/auth/server/authAction';

export const useAuth = () => {
    const [isLoggingOut, startTransition] = useTransition();

    const reset = authStore((state) => state.reset);
    const user = authStore(selectAuthUser);
    const isInitializing = authStore(selectAuthIsInitializing);
    const isAuthenticated = authStore(selectAuthIsAuthenticated);

    const handleLogout = (onSettled?: () => void) => {
        startTransition(async () => {
            const result = await logoutAction();
            if (!result.ok) {
                console.warn('[useAuth] logout API failed, clearing local state anyway');
            }
            reset();
            onSettled?.();
        });
    };

    return {
        user,
        isInitializing,
        isAuthenticated,
        isLoggingOut,
        handleLogout,
    };
};