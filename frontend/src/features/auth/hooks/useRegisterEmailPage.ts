'use client';

import { useState } from 'react';
import { toast as sonner } from 'sonner';

import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { registerEmailAction } from '@/features/auth/server/actions/registerAction';
import type { RegisterEmailRequest } from '@/__generated__/model';
import type { ActionResult } from '@/shared/actions/type';
import type { RegisterEmailPageViewModel } from '@/features/auth/view-models/registerFlow';

export const useRegisterEmailPage = (): RegisterEmailPageViewModel => {
    const [actionResult, setActionResult] = useState<ActionResult | null>(null);

    useActionErrorHandler(actionResult);

    const handleSubmit = async (data: RegisterEmailRequest) => {
        setActionResult(null);

        const result = await registerEmailAction({ email: data.email });

        if (result.ok) {
            sonner.success(result.data.message);
            return;
        }

        setActionResult(result);
    };

    return {
        onSubmit: handleSubmit,
    };
};
