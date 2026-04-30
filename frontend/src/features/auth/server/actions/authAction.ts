'use server';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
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
        serverFetch('/auth/login', {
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
        serverFetch('/auth/logout', {
            method: 'POST',
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            cache: 'no-store',
        }),
    );

    await clearAuthCookie();

    return result;
}