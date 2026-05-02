'use server';

import { runServerAction } from '@/shared/actions/run-server-action';
import { serverApi } from '@/shared/api/fetch/server-api';

import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetBodyBody,
    PasswordResetResponseData,
} from '@/__generated__/model';

export async function passwordResetRequestAction(
    payload: PasswordResetBodyBody,
): Promise<ActionResult<PasswordResetResponseData>> {
    await runServerAction(() =>
        serverApi('/auth/password-reset/request', {
            method: 'POST',
            body: JSON.stringify(payload),
            cache: 'no-store',
        }),
    );

    // セキュリティ：常に成功扱い
    return {
        ok: true,
        data: {
            message: 'メールを送信しました。',
        } as PasswordResetResponseData,
    };
}
