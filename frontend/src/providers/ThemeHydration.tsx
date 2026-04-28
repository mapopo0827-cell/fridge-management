'use client';

import { useEffect } from 'react';
import {
    themeStore,
    THEME_STORAGE_KEY,
    type ThemeMode,
} from '@/shared/stores/themeStore';

interface Props {
    initialTheme: ThemeMode;
}

export const ThemeHydration = ({ initialTheme }: Props) => {
    useEffect(() => {
        const stored = localStorage.getItem(THEME_STORAGE_KEY);
        const mode = stored === 'dark' || stored === 'light'
            ? stored
            : initialTheme;

        // 初期描画は server cookie で決め、hydrate後に localStorage 優先で同期する。
        themeStore.getState().initialize(mode);
    }, [initialTheme]);

    return null;
};
