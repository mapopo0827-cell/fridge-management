'use client';

import { useState } from 'react';
import { toast as sonner } from 'sonner';

import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { requestPasswordResetEmail } from '@/features/auth/api/authApi';
import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetFormValues,
    PasswordResetRequestPageViewModel,
} from '@/features/auth/view-models/registerFlow';

export const usePasswordResetRequestPage =
    (): PasswordResetRequestPageViewModel => {
        const [actionResult, setActionResult] =
            useState<ActionResult | null>(null);

        const [isSent, setIsSent] = useState(false);

        useActionErrorHandler(actionResult);

        const handleSubmit = async (
            data: PasswordResetFormValues,
        ) => {
            setActionResult(null);

            const result = await requestPasswordResetEmail({
                email: data.email,
            });

            if (result.ok) {
                sonner.success(result.data.message);
                setIsSent(true);
                return;
            }

            // 存在有無を推測させないため、失敗時も送信完了UIを表示
            setIsSent(true);

            setActionResult({
                ok: false,
                status: result.status,
                messages: [result.message],
            });
        };

        return {
            onSubmit: handleSubmit,
            isSent,
        };
    };
