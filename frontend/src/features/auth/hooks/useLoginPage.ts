'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast as sonner } from 'sonner';

import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { AppRoutePath } from '@/config/routes';
import { loginAction } from '@/features/auth/server/actions/authAction';

import type { LoginRequest } from '@/__generated__/model';
import type { ActionResult } from '@/shared/actions/type';

interface LoginPageProps {
    onSubmit: (data: LoginRequest) => Promise<void>;
}

export const useLoginPage = (): LoginPageProps => {
    const router = useRouter();
    const [actionResult, setActionResult] = useState<ActionResult | null>(null);

    useActionErrorHandler(actionResult);

    const handleSubmit = async (data: LoginRequest) => {
        setActionResult(null);

        const result = await loginAction(data);
        if (result.ok) {
            sonner.success('ログインしました。');
            router.replace(AppRoutePath.Dashboard);
        } else {
            setActionResult(result);
        }
    };

    return {
        onSubmit: handleSubmit,
    };
};
