'use server';

import { serverApi } from '@/shared/api/fetch/server-api';
import { runServerAction } from '@/shared/actions/run-server-action';
import type { LoginBodyBody, LoginResponse } from '@/__generated__/model';
import {
    setAuthCookie,
    clearAuthCookie,
    getAuthToken,
} from '@/features/auth/server/cookie/authCookie';

export async function loginAction(
    payload: LoginBodyBody,
) {
    const result = await runServerAction<LoginResponse>(() =>
        serverApi<LoginResponse>('/auth/login', {
            method: 'POST',
            cache: 'no-store',
            body: JSON.stringify(payload),
        }),
    );

    if (!result.ok) {
        return result;
    }

    await setAuthCookie(result.data.token);

    return result;
}

export async function logoutAction() {
    const token = await getAuthToken();

    const result = await runServerAction<void>(() =>
        serverApi<void>('/auth/logout', {
            method: 'POST',
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            cache: 'no-store',
        }),
    );

    await clearAuthCookie();

    return result;
}