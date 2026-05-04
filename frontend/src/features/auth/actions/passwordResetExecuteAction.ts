'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import { serverApi } from '@/shared/api/fetch/server-api';

import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetExecuteRequest,
    PasswordResetExecuteResponseData,
} from '@/__generated__/model';

export async function passwordResetExecuteAction(
    payload: PasswordResetExecuteRequest,
): Promise<ActionResult<PasswordResetExecuteResponseData>> {
    return runServerAction(() =>
        serverApi('/auth/password-reset/execute', {
            method: 'POST',
            body: payload,
            cache: 'no-store',
        }),
    );
}
