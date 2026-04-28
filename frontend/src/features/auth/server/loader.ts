import 'server-only';

import { fetchOrThrow } from '@/shared/api/fetch/server-fetch';
import type { AuthUserResponse } from '@/__generated__/model';

export async function loadAuthUser(): Promise<AuthUserResponse | null> {
    return fetchOrThrow<AuthUserResponse>('/auth/me', {
        cache: 'no-store',
    });
}
