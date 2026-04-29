'use client';

import { useContext } from 'react';
import { AuthContext } from '@/features/auth/ui/providers/AuthProvider';

export const useAuth = () => {
    const user = useContext(AuthContext);

    if (!user) {
        throw new Error('useAuth must be used within AuthProvider');
    }

    return {
        user,
    };
};