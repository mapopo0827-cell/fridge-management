'use client';

import { createContext } from 'react';
import type { AuthUserResponse } from '@/__generated__/model';

interface Props {
    children: React.ReactNode;
    user: AuthUserResponse;
}

export const AuthContext = createContext<AuthUserResponse | null>(null);

export const AuthProvider = ({ children, user }: Props) => {
    return <AuthContext.Provider value={user}>{children}</AuthContext.Provider>;
};