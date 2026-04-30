'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast as sonner } from 'sonner';

import { AppRoutePath } from '@/config/routes';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { registerPasswordAction } from '@/features/auth/server/actions/registerAction';
import type { ActionResult } from '@/shared/actions/type';
import type {
    RegisterPasswordFormValues,
    RegisterPasswordPageViewModel,
} from '@/features/auth/view-models/registerFlow';

export const useRegisterPasswordPage = (): RegisterPasswordPageViewModel => {
    const router = useRouter();

    const [actionResult, setActionResult] = useState<ActionResult | null>(null);

    useActionErrorHandler(actionResult);

    const handleSubmit = async (data: RegisterPasswordFormValues) => {
        const result = await registerPasswordAction({
            password: data.password,
            password_confirmation: data.password_confirmation,
        });

        if (result.ok) {
            sonner.success(result.data.message);
            router.replace(AppRoutePath.Dashboard);
            return;
        }

        setActionResult(result);
    };

    return {
        onSubmit: handleSubmit,
    };
};
