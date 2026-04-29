'use client';

import { cn } from "@/shared/utils/style";
import { Sidebar } from "@/shared/components/sidebar/Sidebar";
import type { SidebarMenuItem, UserInfo } from "@/shared/components/sidebar/types";
import { uiStore, selectSidebarCollapsed } from '@/shared/stores/uiStore';

export interface Props {
    children: React.ReactNode;
    menuItems: SidebarMenuItem[];
    user: UserInfo;
    onLogout: () => void;
}

export const PrivateLayout = ({ children, menuItems, user, onLogout }: Props) => {
    const sidebarCollapsed = uiStore(selectSidebarCollapsed);
    const setSidebarCollapsed = uiStore((state) => state.setSidebarCollapsed);

    return (
        <div className="flex min-h-screen bg-gray-100">
            <div className={cn(
                "transition-all duration-300",
                sidebarCollapsed ? "w-20" : "w-64"
            )}>
                <Sidebar
                    user={user}
                    menuItems={menuItems}
                    isCollapsed={sidebarCollapsed}
                    onToggle={setSidebarCollapsed}
                    onLogout={onLogout}
                />
            </div>
            <main className="flex-1 overflow-auto pt-10 pb-14 px-12 lg:px-14">
                {children}
            </main>
        </div>
    );
};
