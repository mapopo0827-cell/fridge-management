'use client';

import { usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { cn } from '@/shared/utils/style';
import { Button } from '@/shared/components';
import { SidebarUser } from '@/shared/components/sidebar/SidebarUser';
import { SidebarItem } from '@/shared/components/sidebar/SidebarItem';
import type { SidebarMenuItem, UserInfo } from '@/shared/components/sidebar/types';

export interface Props {
    menuItems: SidebarMenuItem[];
    user: UserInfo;
    isCollapsed?: boolean;
    onToggle?: (collapsed: boolean) => void;
    onLogout?: () => void;
}

export const Sidebar = ({
    menuItems,
    user,
    isCollapsed = false,
    onToggle,
    onLogout,
}: Props) => {
    const pathname = usePathname();
    const collapsed = isCollapsed;

    const handleToggle = () => {
        onToggle?.(!collapsed);
    };

    return (
        <aside
            className={cn(
                'fixed left-0 top-0 h-screen bg-linear-to-b from-gray-900 to-gray-950 text-white flex flex-col transition-all duration-300 z-40',
                collapsed ? 'w-20' : 'w-64'
            )}
        >
            {/* Header */}
            <div className="h-16 flex items-center justify-between px-5 border-b border-white/5">
                {!collapsed && (
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                            <span className="text-[15px] font-bold text-white">F</span>
                        </div>
                        <span className="text-[15px] font-semibold text-white/90">
                            冷蔵庫管理
                        </span>
                    </div>
                )}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleToggle}
                    unstableClassName="text-gray-500 hover:text-white hover:bg-white/5 ml-auto rounded-lg h-9 w-9"
                >
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </Button>
            </div>

            {/* Menu */}
            <nav className="flex-1 py-5 px-3.5 overflow-y-auto">
                <ul className="space-y-1.5">
                    {menuItems.map((item) => (
                        <SidebarItem
                            key={item.label}
                            item={item}
                            collapsed={collapsed}
                            isActive={pathname === item.href}
                        />
                    ))}
                </ul>
            </nav>

            {/* User */}
            <SidebarUser
                collapsed={collapsed}
                user={user}
                onLogout={onLogout}
            />
        </aside>
    );
};