'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import { clientApi } from '@/shared/api/fetch/client-api';
import { setAuthCookie } from '@/features/auth/server/cookie/authCookie';
import {
    clearRegistrationCookie,
    getRegistrationId,
    setRegistrationCookie,
} from '../cookie/registrationCookie';
import type { ActionResult } from '@/shared/actions/type';

import type {
    RegisterEmailBodyBody,
    RegisterEmailResponseData,
    RegisterVerifyBodyBody,
    RegisterVerifyResponseData,
    RegisterPasswordResponseData,
} from '@/__generated__/model';

type RegisterPasswordActionInput = {
    password: string;
    password_confirmation: string;
};

/** メール登録 */
export async function registerEmailAction(
    payload: RegisterEmailBodyBody,
) {
    const result = await runServerAction<RegisterEmailResponseData>(
        () =>
            clientApi<RegisterEmailResponseData>('/auth/register/email', {
                method: 'POST',
                body: JSON.stringify(payload),
                cache: 'no-store',
            }),
        {
            revalidate: [],
        },
    );

    if (result.ok) {
        await setRegistrationCookie(result.data.registrationId);
    }

    return result;
}

/** メール認証 */
export async function verifyRegisterEmailAction(
    payload: RegisterVerifyBodyBody,
) {
    const result = await runServerAction<RegisterVerifyResponseData>(
        () =>
            clientApi<RegisterVerifyResponseData>('/auth/register/verify', {
                method: 'POST',
                body: JSON.stringify(payload),
                cache: 'no-store',
            }),
        {
            revalidate: [],
        },
    );

    if (result.ok) {
        await setRegistrationCookie(payload.registrationId);
    }

    return result;
}

/** パスワード登録 */
export async function registerPasswordAction(
    payload: RegisterPasswordActionInput,
): Promise<ActionResult<RegisterPasswordResponseData>> {
    const registrationId = await getRegistrationId();

    if (!registrationId) {
        return {
            ok: false,
            status: 400,
            messages: ['登録セッションが見つかりません。最初からやり直してください。'],
        };
    }

    const result = await runServerAction<RegisterPasswordResponseData>(
        () =>
            clientApi<RegisterPasswordResponseData>('/auth/register/password', {
                method: 'POST',
                body: JSON.stringify({
                    registrationId,
                    ...payload,
                }),
                cache: 'no-store',
            }),
        {
            revalidate: [],
        },
    );

    if (result.ok) {
        await setAuthCookie(result.data.token);
        await clearRegistrationCookie();
    }

    return result;
}
