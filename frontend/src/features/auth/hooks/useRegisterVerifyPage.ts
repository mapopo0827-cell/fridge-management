'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { AppRoutePath } from '@/config/routes';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { verifyRegisterEmailAction } from '@/features/auth/server/actions/registerAction';
import type { ActionResult } from '@/shared/actions/type';
import type { RegisterVerifyPageViewModel } from '@/features/auth/view-models/registerFlow';

export const useRegisterVerifyPage = (): RegisterVerifyPageViewModel => {
    const router = useRouter();

    const [actionResult, setActionResult] = useState<ActionResult | null>(null);
    const [isVerifying, setIsVerifying] = useState(true);
    const hasRequestedRef = useRef(false);

    useActionErrorHandler(actionResult);

    useEffect(() => {
        if (hasRequestedRef.current) {
            return;
        }

        hasRequestedRef.current = true;

        let mounted = true;

        const searchParams = new URLSearchParams(window.location.search);
        const registrationId = searchParams.get('registrationId');
        const token = searchParams.get('token');

        const verify = async () => {
            if (!registrationId || !token) {
                if (mounted) {
                    setActionResult({
                        ok: false,
                        status: 400,
                        messages: ['認証リンクが不正です。もう一度メールを送信してください。'],
                    });
                    setIsVerifying(false);
                }
                return;
            }

            const result = await verifyRegisterEmailAction({ registrationId, token });

            if (!mounted) {
                return;
            }

            if (result.ok) {
                router.replace(AppRoutePath.RegisterPassword);
                return;
            }

            setActionResult(result);
            setIsVerifying(false);
        };

        void verify();

        return () => {
            mounted = false;
        };
    }, [router]);

    return {
        isVerifying,
    };
};
