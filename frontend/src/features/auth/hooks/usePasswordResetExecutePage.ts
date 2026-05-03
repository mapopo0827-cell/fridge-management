'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast as sonner } from 'sonner';

import { AppRoutePath } from '@/config/routes';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { passwordResetExecuteAction } from '@/features/auth/actions/passwordResetExecuteAction';

import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetExecuteFormValues,
    PasswordResetExecutePageViewModel,
} from '@/features/auth/view-models/registerFlow';

export const usePasswordResetExecutePage =
    (): PasswordResetExecutePageViewModel => {
        const router = useRouter();
        const searchParams = useSearchParams();

        const [actionResult, setActionResult] =
            useState<ActionResult | null>(null);
        const [isCompleted, setIsCompleted] = useState(false);

        const token = searchParams.get('token') ?? '';
        const email = searchParams.get('email') ?? '';
        const isReady = token.length > 0 && email.length > 0;

        useActionErrorHandler(actionResult);

        const handleSubmit = async (
            data: PasswordResetExecuteFormValues,
        ) => {
            if (!isReady) {
                setActionResult({
                    ok: false,
                    status: 400,
                    messages: ['再設定リンクが不正です。再度メール送信を行ってください。'],
                });
                return;
            }

            setActionResult(null);

            const result = await passwordResetExecuteAction({
                token,
                email,
                password: data.password,
                password_confirmation: data.password_confirmation,
            });

            if (result.ok) {
                sonner.success(result.data.message);
                setIsCompleted(true);

                router.replace(AppRoutePath.Login);
                return;
            }

            setActionResult(result);
        };

        return {
            onSubmit: handleSubmit,
            token,
            email,
            isReady,
            isCompleted,
        };
    };
