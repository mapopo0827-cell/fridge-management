'use client';

import { useRouter } from "next/navigation";
import { Package, Archive, ClipboardList, LayoutDashboard } from "lucide-react";

import type { SidebarMenuItem } from "@/shared/components/sidebar/types";
import { AppRoutePath } from "@/config/routes";
import { useAuth } from "@/features/auth/hooks/useAuth";

const menuItems: SidebarMenuItem[] = [
    { icon: LayoutDashboard, label: "ダッシュボード", href: AppRoutePath.Dashboard },
    { icon: Package, label: "食材管理", href: AppRoutePath.Foods },
    { icon: Archive, label: "保管場所", href: AppRoutePath.Containers },
    { icon: ClipboardList, label: "在庫管理", href: AppRoutePath.Inventories },
];

export const usePrivateLayout = () => {
    const router = useRouter();
    const { user: storeUser, handleLogout } = useAuth();

    const user = {
        name: storeUser?.name ?? '',
        email: storeUser?.email ?? '',
    };

    const handleLogoutClick = () => {
        handleLogout(() => {
            //router.replace(AppRoutePath.Login);
        });
    };

    return {
        menuItems,
        user,
        onLogout: handleLogoutClick,
    };
};
