import 'server-only';

import type { UserResponse } from '@/__generated__/model';
import type { ApiResult } from '@/shared/api';
import { serverApi } from '@/shared/api/runtime/server-api';

// TODO openapi
export interface UserProfileUpdatePayload {
    name: string;
    email: string;
}

/**
 * Server Action からのみ呼ぶ想定のプロフィール更新。
 * API通信を1箇所に寄せて、実装差異を防ぐ。
 */
export async function updateUserProfile(
    payload: UserProfileUpdatePayload,
): Promise<ApiResult<UserResponse>> {
    return serverApi<UserResponse>('/user', {
        method: 'PUT',
        body: JSON.stringify(payload),
        cache: 'no-store',
    });
}
