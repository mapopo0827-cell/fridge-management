'use client';

import { useEffect, useRef } from 'react';
import { errorModalStore } from '@/shared/stores/errorModalStore';
import { API_ERROR_TITLE } from '@/config/api';
import type { ActionResult } from '@/shared/actions/type';

function resolveTitle(status?: number): string {
    if (!status) {
        return API_ERROR_TITLE.SERVER;
    }

    if (status >= 400 && status < 500) {
        return API_ERROR_TITLE.VALIDATION;
    }

    return API_ERROR_TITLE.SERVER;
}

export function useActionErrorHandler(result: ActionResult | null) {
    // StrictMode での二重実行防止のため、前回の result を保持する ref を用意
    const lastRef = useRef<ActionResult | null>(null);

    useEffect(() => {
        // result が null、成功、前回と同じのいずれかの場合はエラーモーダルを表示しない
        if (!result || result.ok || result === lastRef.current) {
            return;
        }

        lastRef.current = result;

        errorModalStore.getState().open({
            status: result.status,
            title: resolveTitle(result.status),
            messages: result.messages,
        });
    }, [result]);
}
