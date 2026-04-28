import { create } from 'zustand';

export const THEME_COOKIE_KEY = 'theme';
export const THEME_STORAGE_KEY = 'theme';

export type ThemeMode = 'light' | 'dark';

interface ThemeStore {
    mode: ThemeMode;
    initialized: boolean;
    setMode: (mode: ThemeMode) => void;
    toggle: () => void;
    initialize: (mode: ThemeMode) => void;
}

function applyTheme(mode: ThemeMode): void {
    if (typeof document === 'undefined') return;

    document.documentElement.dataset.theme = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');

    localStorage.setItem(THEME_STORAGE_KEY, mode);
    document.cookie = `${THEME_COOKIE_KEY}=${mode}; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export const themeStore = create<ThemeStore>((set, get) => ({
    mode: 'light',
    initialized: false,

    setMode: (mode) => {
        applyTheme(mode);
        set({ mode });
    },

    toggle: () => {
        const next = get().mode === 'dark' ? 'light' : 'dark';
        get().setMode(next);
    },

    initialize: (mode) => {
        applyTheme(mode);
        set({ mode, initialized: true });
    },
}));

export const selectThemeMode = (state: ThemeStore): ThemeMode => state.mode;
