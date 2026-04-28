import 'server-only';

import { loadUserProfile } from '@/features/profile/server/loader';
import { ProfilePageView } from '@/features/profile/ui/views/ProfilePageView';

export const ProfilePageContainer = async () => {
    const user = await loadUserProfile();

    return <ProfilePageView user={user} />;
};