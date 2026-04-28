'use client';

import { useEffect } from 'react';

import type { AuthUserResponse } from '@/__generated__/model';
import { authStore } from '@/features/auth/stores/authStore';

export function useInitializeAuth(initialUser: AuthUserResponse | null) {
    useEffect(() => {
        const { setUser, setIsInitializing } = authStore.getState();

        setUser(initialUser);
        setIsInitializing(false);
    }, [initialUser]);
}
