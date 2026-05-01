import 'server-only';

import { serverApi } from '@/shared/api/runtime/server-api';
import type { AuthUserResponse } from '@/__generated__/model';

export async function loadAuthUser(): Promise<AuthUserResponse | null> {
    const result = await serverApi<AuthUserResponse>('/auth/me', {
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
