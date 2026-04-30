'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast as sonner } from 'sonner';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';

import {
    consumeInventoryAction,
    moveInventoryAction,
    expireInventoryAction,
    discardInventoryAction,
    updateInventoryAction,
} from '@/features/inventory/server/actions/inventoryAction';
import type { ActionResult } from '@/shared/actions/type';

export const useInventoryCommands = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [actionResult, setActionResult] = useState<ActionResult | null>(null);

    useActionErrorHandler(actionResult);

    const consume = (id: string, quantity: number) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await consumeInventoryAction(id, { quantity });
            if (result.ok) {
                router.refresh();
                sonner.success('消費を記録しました');
            } else {
                setActionResult(result);
            }
        });
    };

    const expire = (id: string) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await expireInventoryAction(id);
            if (result.ok) {
                router.refresh();
                sonner.success('期限切れを記録しました');
            } else {
                setActionResult(result);
            }
        });
    };

    const discard = (id: string) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await discardInventoryAction(id);
            if (result.ok) {
                router.refresh();
                sonner.success('廃棄を記録しました');
            } else {
                setActionResult(result);
            }
        });
    };

    const move = (id: string, containerId: string) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await moveInventoryAction(id, { containerId });
            if (result.ok) {
                router.refresh();
                sonner.success('移動を記録しました');
            } else {
                setActionResult(result);
            }
        });
    };

    const update = (
        id: string,
        payload: { containerId: string; quantity: number; expiredAt?: string },
        onSuccess?: () => void,
    ) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await updateInventoryAction(id, payload);
            if (result.ok) {
                router.refresh();
                sonner.success('在庫を更新しました');
                onSuccess?.();
            } else {
                setActionResult(result);
            }
        });
    };

    return {
        consume,
        move,
        expire,
        discard,
        update,
        isPending,
    };
};
