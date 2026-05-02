import 'server-only';

import { cookies } from 'next/headers';
import { isProduction } from '@/env';

export const REGISTRATION_COOKIE_NAME = 'registration-id';

export async function setRegistrationCookie(registrationId: string) {
    const cookieStore = await cookies();
    cookieStore.set(REGISTRATION_COOKIE_NAME, registrationId, {
        httpOnly: true,
        secure: isProduction,
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60,
    });
}

export async function clearRegistrationCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(REGISTRATION_COOKIE_NAME);
}

export async function getRegistrationId() {
    const cookieStore = await cookies();
    return cookieStore.get(REGISTRATION_COOKIE_NAME)?.value;
}
