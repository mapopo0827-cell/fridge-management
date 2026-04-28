import { create } from 'zustand';

import type { AuthUserResponse } from '@/__generated__/model';

// TODO:Next.jsはApp Routerに移行したら、zustandの代わりにServer ComponentとClient Componentを適切に使い分ける形にリファクタリングする？？？
// TODO:認証のフローを要整理
interface AuthStore {
    user: AuthUserResponse | null;
    isInitializing: boolean;
    setUser: (user: AuthUserResponse | null) => void;
    setIsInitializing: (init: boolean) => void;
    reset: () => void;
}

export const authStore = create<AuthStore>((set) => ({
    user: null,
    isInitializing: true,
    setUser: (user) => set({ user }),
    setIsInitializing: (init) => set({ isInitializing: init }),
    reset: () =>
        set({
            user: null,
            isInitializing: false,
        }),
}));

/** 認証ユーザー取得用セレクター */
export const selectAuthUser = (state: AuthStore): AuthUserResponse | null => state.user;

/** 初期化状態取得用セレクター */
export const selectAuthIsInitializing = (state: AuthStore): boolean => state.isInitializing;

/** 認証状態取得用セレクター（派生値） */
export const selectAuthIsAuthenticated = (state: AuthStore): boolean => Boolean(state.user);