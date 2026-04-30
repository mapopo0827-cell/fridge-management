'use client';

import { createContext } from 'react';
import type { AuthUserResponse } from '@/__generated__/model';

interface Props {
    children: React.ReactNode;
    user: AuthUserResponse;
}

/**
 * 認証ユーザーのコンテキスト
 */
export const AuthContext = createContext<AuthUserResponse | null>(null);

/**
 * 認証ユーザーをアプリ全体に提供するProvider
 */
export const AuthProvider = ({ children, user }: Props) => {
    return (
        <AuthContext.Provider value={user}>
            {children}
        </AuthContext.Provider>
    );
};
