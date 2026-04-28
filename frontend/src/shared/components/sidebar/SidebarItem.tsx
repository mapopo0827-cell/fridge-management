'use client';

import Link from 'next/link';
import { cn } from '@/shared/utils/style';
import type { SidebarMenuItem } from '@/shared/components/sidebar/types';

export interface Props {
    item: SidebarMenuItem;
    isActive: boolean;
    collapsed: boolean;
}

export const SidebarItem = ({ item, isActive, collapsed }: Props) => {
    const Icon = item.icon;

    return (
        <li>
            <Link
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                    'group flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all duration-200',
                    isActive
                        ? 'bg-white/10 text-white shadow-sm backdrop-blur-sm'
                        : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
                )}
            >
                <Icon size={20} />
                {!collapsed && (
                    <span className="text-[15px] font-medium truncate">
                        {item.label}
                    </span>
                )}
            </Link>
        </li>
    );
};