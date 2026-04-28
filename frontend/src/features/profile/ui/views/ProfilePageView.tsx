import type { UserResponse } from '@/__generated__/model';
import { ProfileForm } from '@/features/profile/ui/components/ProfileForm';
import { ThemeToggle } from '@/features/profile/ui/components/ThemeToggle';

interface Props {
    user: UserResponse;
}

export const ProfilePageView = ({ user }: Props) => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-gray-900">プロフィール</h1>
            <ProfileForm user={user} />
            <ThemeToggle />
        </div>
    );
};