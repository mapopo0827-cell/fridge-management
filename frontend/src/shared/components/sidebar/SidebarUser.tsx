import Link from 'next/link';
import { AppRoutePath } from '@/config/routes';
import { Button } from '@/shared/components';

export type UserInfo = {
    name: string;
    email: string;
};

interface Props {
    collapsed: boolean;
    user: UserInfo;
    onLogout?: () => void;
}

export const SidebarUser = ({
    collapsed,
    user,
    onLogout,
}: Props) => {
    return (
        <div className="p-3.5 border-t border-white/5">
            <Link
                href={AppRoutePath.Profile}
                className="flex items-center gap-3.5 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-white/5"
                title="プロフィール"
            >
                <div className="h-10 w-10 bg-linear-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shrink-0 text-[15px] font-semibold">
                    {user.name ? user.name[0] : '?'}
                </div>
                {!collapsed && (
                    <div className="flex-1 min-w-0">
                        <p className="text-[15px] font-medium truncate text-white/90">{user.name}</p>
                        <p className="text-sm text-gray-500 truncate">{user.email}</p>
                    </div>
                )}
            </Link>
            {!collapsed && onLogout && (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={onLogout}
                    unstableClassName="w-full mt-2 text-gray-400 hover:text-white hover:bg-white/5 justify-center text-sm"
                >
                    ログアウト
                </Button>
            )}
        </div>
    );
};
