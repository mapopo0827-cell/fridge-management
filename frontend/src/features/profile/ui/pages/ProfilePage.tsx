import { Suspense } from 'react';
import { SkeletonCard } from '@/shared/components';
import { ProfilePageContainer } from '@/features/profile/ui/containers/ProfilePageContainer';

export const ProfilePage = () => {
    return (
        <Suspense fallback={<SkeletonCard cards={2} className="grid-cols-1" cardClassName="h-48" />}>
            <ProfilePageContainer />
        </Suspense>
    );
};