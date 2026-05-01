'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import { serverApi } from '@/shared/api/runtime/server-api';
import type { ActionResult } from '@/shared/actions/type';

import type {
    PasswordResetBodyBody,
    PasswordResetResponseData,
} from '@/__generated__/model';

/**
 * パスワードリセット要求
 */
export async function passwordResetAction(
    payload: PasswordResetBodyBody,
): Promise<ActionResult<PasswordResetResponseData>> {
    const result =
        await runServerAction<PasswordResetResponseData>(
            () =>
                // TODO JSON渡すのやめたい
                // TODO ClientFecthが正しいか
                serverApi('/auth/password-reset/email', {
                    method: 'POST',
                    body: JSON.stringify(payload),
                    cache: 'no-store',
                }),
            {
                revalidate: [],
            },
        );

    return result;
}
