import { create } from 'zustand';

interface UiStore {
    isSidebarCollapsed: boolean;
    setSidebarCollapsed: (collapsed: boolean) => void;
    toggleSidebar: () => void;
}

export const uiStore = create<UiStore>((set) => ({
    isSidebarCollapsed: false,
    setSidebarCollapsed: (collapsed) => set({ isSidebarCollapsed: collapsed }),
    toggleSidebar: () => set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),
}));

export const selectSidebarCollapsed = (state: UiStore): boolean => state.isSidebarCollapsed;