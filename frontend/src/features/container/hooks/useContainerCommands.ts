'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast as sonner } from 'sonner';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { createContainerAction, updateContainerAction, deleteContainerAction } from '@/features/container/server/containerAction';
import type { ActionResult } from '@/shared/actions/type';
import type { ContainerStoreBodyBody, ContainerUpdateBodyBody } from '@/__generated__/model';

export const useContainerCommands = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [actionResult, setActionResult] = useState<ActionResult | null>(null);

    useActionErrorHandler(actionResult);

    const createContainer = (payload: ContainerStoreBodyBody) =>
        new Promise<boolean>((resolve) => {
            startTransition(async () => {
                setActionResult(null);
                const result = await createContainerAction(payload);
                if (result.ok) {
                    sonner.success('保管場所を追加しました');
                    resolve(true);
                } else {
                    setActionResult(result);
                    resolve(false);
                }
            });
        });

    const updateContainer = (id: string, payload: ContainerUpdateBodyBody) =>
        new Promise<boolean>((resolve) => {
            startTransition(async () => {
                setActionResult(null);
                const result = await updateContainerAction(id, payload);
                if (result.ok) {
                    sonner.success('保管場所を更新しました');
                    resolve(true);
                } else {
                    setActionResult(result);
                    resolve(false);
                }
            });
        });

    const deleteContainer = (id: string) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await deleteContainerAction(id);
            if (result.ok) {
                router.refresh();
                sonner.success('保管場所を削除しました');
            } else {
                setActionResult(result);
            }
        });
    };

    return {
        createContainer,
        updateContainer,
        deleteContainer,
        isPending,
    };
};
