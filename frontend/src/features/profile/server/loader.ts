import 'server-only';

import type { UserResponse } from '@/__generated__/model';
import { serverApiOrThrow } from '@/shared/api/fetch/server-api';
import { userCache } from '@/shared/cache/user';

export async function loadUserProfile(): Promise<UserResponse> {
    return serverApiOrThrow<UserResponse>('/user', {
        next: {
            revalidate: 60,
            tags: [
                userCache.detail('me'),
            ],
        },
    });
}
