'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import { serverApi } from '@/shared/api/fetch/server-api';

import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetExecuteBodyBody,
    PasswordResetExecuteResponseData,
} from '@/__generated__/model';

export async function passwordResetExecuteAction(
    payload: PasswordResetExecuteBodyBody,
): Promise<ActionResult<PasswordResetExecuteResponseData>> {
    return runServerAction(() =>
        serverApi('/auth/password-reset/execute', {
            method: 'POST',
            body: JSON.stringify(payload),
            cache: 'no-store',
        }),
    );
}
