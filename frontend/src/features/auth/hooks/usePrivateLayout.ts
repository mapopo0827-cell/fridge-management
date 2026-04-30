'use client';

import { useTransition } from 'react';
import { useRouter } from "next/navigation";
import { Package, Archive, ClipboardList, LayoutDashboard } from "lucide-react";

import type { SidebarMenuItem } from "@/shared/components/sidebar/types";
import { AppRoutePath } from "@/config/routes";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { logoutAction } from '@/features/auth/server/actions/authAction';

const menuItems: SidebarMenuItem[] = [
    { icon: LayoutDashboard, label: "ダッシュボード", href: AppRoutePath.Dashboard },
    { icon: Package, label: "食材管理", href: AppRoutePath.Foods },
    { icon: Archive, label: "保管場所", href: AppRoutePath.Containers },
    { icon: ClipboardList, label: "在庫管理", href: AppRoutePath.Inventories },
];

export const usePrivateLayout = () => {
    const router = useRouter();
    const [, startTransition] = useTransition();
    const { user } = useAuth();

    const sidebarUser = {
        name: user.name ?? '',
        email: user.email ?? '',
    };

    const handleLogoutClick = () => {
        startTransition(async () => {
            await logoutAction();
            router.replace(AppRoutePath.Login);
            router.refresh();
        });
    };

    return {
        menuItems,
        user: sidebarUser,
        onLogout: handleLogoutClick,
    };
};
