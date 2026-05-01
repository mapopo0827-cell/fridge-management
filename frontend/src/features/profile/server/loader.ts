import 'server-only';

import type { UserResponse } from '@/__generated__/model';
import { serverApiOrThrow } from '@/shared/api/fetch/server-api';

export async function loadUserProfile(): Promise<UserResponse> {
    return serverApiOrThrow<UserResponse>('/user', {
        cache: 'no-store',
    });
}
