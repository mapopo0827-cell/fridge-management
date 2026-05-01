'use client';

import { clientApi } from '@/shared/api/runtime/client-api';
import type {
    PasswordResetRequest,
    PasswordResetResponseData,
    PasswordResetExecuteRequest,
    PasswordResetExecuteResponseData,
} from '@/__generated__/model';
import type { ApiResult } from '@/shared/api/contract';

export async function requestPasswordResetEmail(
    payload: PasswordResetRequest,
): Promise<ApiResult<PasswordResetResponseData>> {
    return clientApi<PasswordResetResponseData>('/auth/password/email', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

export async function resetPassword(
    payload: PasswordResetExecuteRequest,
): Promise<ApiResult<PasswordResetExecuteResponseData>> {
    return clientApi<PasswordResetExecuteResponseData>('/auth/password/reset', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}
