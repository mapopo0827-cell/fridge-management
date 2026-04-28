'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import { AppRoutePath } from '@/config/routes';
import type { UserResponse } from '@/__generated__/model';
import { updateUserProfile, type UserProfileUpdatePayload } from '@/features/profile/server/action';

export async function updateProfileAction(payload: UserProfileUpdatePayload) {
    return runServerAction<UserResponse>(
        () => updateUserProfile(payload),
        {
            revalidate: [AppRoutePath.Profile],
        },
    );
}
