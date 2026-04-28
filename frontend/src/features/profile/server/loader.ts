import 'server-only';

import type { UserResponse } from '@/__generated__/model';
import { fetchOrThrow } from '@/shared/api/fetch/server-fetch';

export async function loadUserProfile(): Promise<UserResponse> {
    return fetchOrThrow<UserResponse>('/user', {
        cache: 'no-store',
    });
}
