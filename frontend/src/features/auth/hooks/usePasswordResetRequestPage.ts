'use client';

import { useState } from 'react';
import { toast as sonner } from 'sonner';

import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { passwordResetRequestAction } from '@/features/auth/actions/passwordResetRequestAction';

import type { ActionResult } from '@/shared/actions/type';
import type {
    PasswordResetFormValues,
    PasswordResetRequestPageViewModel,
} from '@/features/auth/view-models/registerFlow';

export const usePasswordResetRequestPage =
    (): PasswordResetRequestPageViewModel => {
        const [isSent, setIsSent] = useState(false);
        const [actionResult, setActionResult] =
            useState<ActionResult | null>(null);

        useActionErrorHandler(actionResult);

        const handleSubmit = async (
            data: PasswordResetFormValues,
        ) => {
            setActionResult(null);

            const result = await passwordResetRequestAction({
                email: data.email,
            });

            if (result.ok) {
                sonner.success(result.data.message);
                setIsSent(true);
                return;
            }

            setIsSent(true);

            setActionResult(result);
        };

        return {
            onSubmit: handleSubmit,
            isSent,
        };
    };
