'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import type { UserResponse } from '@/__generated__/model';
import { updateUserProfile, type UserProfileUpdatePayload } from '@/features/profile/server/action';
import { userCache } from '@/shared/cache/user';

export async function updateProfileAction(payload: UserProfileUpdatePayload) {
    return runServerAction<UserResponse>(
        () => updateUserProfile(payload),
        {
            revalidate: [
                userCache.detail('me'),
            ],
        },
    );
}
