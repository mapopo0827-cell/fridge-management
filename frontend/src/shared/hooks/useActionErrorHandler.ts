'use client';

import { useEffect, useRef } from 'react';
import { errorModalStore } from '@/shared/stores/errorModalStore';
import { API_ERROR_TITLE } from '@/config/api';
import type { ActionResult } from '@/shared/actions/type';

/**
 * Server Action / API結果のエラーをグローバルモーダルに変換するフック
 */
export function useActionErrorHandler(result: ActionResult | null) {
    // StrictModeによる二重実行対策（同一resultの再処理防止）
    const lastRef = useRef<ActionResult | null>(null);

    useEffect(() => {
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

/**
 * HTTPステータスに応じてエラーモーダルのタイトルを決定
 */
function resolveTitle(status?: number): string {
    if (!status) {
        return API_ERROR_TITLE.SERVER;
    }

    if (status >= 400 && status < 500) {
        return API_ERROR_TITLE.VALIDATION;
    }

    return API_ERROR_TITLE.SERVER;
}