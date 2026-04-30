import { create } from 'zustand';

/**
 * アプリ全体のUI状態管理
 */
interface UiStore {
    isSidebarCollapsed: boolean;

    /**
     * サイドバーの開閉状態を明示的に設定
     */
    setSidebarCollapsed: (collapsed: boolean) => void;

    /**
     * サイドバーの開閉状態を反転させる
     * トグル操作専用
     */
    toggleSidebar: () => void;
}

export const uiStore = create<UiStore>((set) => ({
    isSidebarCollapsed: false,

    setSidebarCollapsed: (collapsed) =>
        set({ isSidebarCollapsed: collapsed }),

    toggleSidebar: () =>
        set((state) => ({
            isSidebarCollapsed: !state.isSidebarCollapsed,
        })),
}));

/**
 * サイドバー状態のみを取得するselector
 * NOTE: 再レンダリング最適化用
 */
export const selectSidebarCollapsed = (state: UiStore): boolean =>
    state.isSidebarCollapsed;
