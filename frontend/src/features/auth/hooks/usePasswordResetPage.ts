'use client';

import { useState } from 'react';
import { toast as sonner } from 'sonner';

import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { passwordResetAction } from '@/features/auth/server/actions/passwordResetAction';
import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetFormValues,
    PasswordResetPageViewModel,
} from '@/features/auth/view-models/registerFlow';

export const usePasswordResetPage =
    (): PasswordResetPageViewModel => {
        const [actionResult, setActionResult] =
            useState<ActionResult | null>(null);

        const [isSent, setIsSent] = useState(false);

        useActionErrorHandler(actionResult);

        const handleSubmit = async (
            data: PasswordResetFormValues,
        ) => {
            const result = await passwordResetAction({
                email: data.email,
            });

            if (result.ok) {
                sonner.success('メールを送信しました');
                setIsSent(true);
                return;
            }

            // エラーでもユーザーには詳細を出さない
            setIsSent(true);

            setActionResult(result);
        };

        return {
            onSubmit: handleSubmit,
            isSent,
        };
    };
