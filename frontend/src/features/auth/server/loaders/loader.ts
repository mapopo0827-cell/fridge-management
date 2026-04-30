import 'server-only';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
import type { AuthUserResponse } from '@/__generated__/model';

export async function loadAuthUser(): Promise<AuthUserResponse | null> {
    const result = await serverFetch<AuthUserResponse>('/auth/me', {
        cache: 'no-store',
    });

    if (result.ok) {
        return result.data;
    }

    if (result.status === 401 || result.status === 403) {
        return null;
    }

    throw new Error(result.message);
}
