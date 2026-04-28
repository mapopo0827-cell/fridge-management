'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast as sonner } from 'sonner';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import { createFoodAction, updateFoodAction, deleteFoodAction } from '@/features/food/server/foodAction';
import { addInventoryAction } from '@/features/inventory/server/actions/addInventoryAction';
import type { ActionResult } from '@/shared/actions/type';
import type { FoodStoreBodyBody, FoodUpdateBodyBody } from '@/__generated__/model';

export const useFoodCommands = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [actionResult, setActionResult] = useState<ActionResult | null>(null);

    useActionErrorHandler(actionResult);

    const createFood = (payload: FoodStoreBodyBody) =>
        new Promise<boolean>((resolve) => {
            startTransition(async () => {
                setActionResult(null);
                const result = await createFoodAction(payload);
                if (result.ok) {
                    sonner.success('食材を追加しました');
                    resolve(true);
                } else {
                    setActionResult(result);
                    resolve(false);
                }
            });
        });

    const updateFood = (id: string, payload: FoodUpdateBodyBody) =>
        new Promise<boolean>((resolve) => {
            startTransition(async () => {
                setActionResult(null);
                const result = await updateFoodAction(id, payload);
                if (result.ok) {
                    sonner.success('食材を更新しました');
                    resolve(true);
                } else {
                    setActionResult(result);
                    resolve(false);
                }
            });
        });

    const deleteFood = (id: string) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await deleteFoodAction(id);
            if (result.ok) {
                router.refresh();
                sonner.success('食材を削除しました');
            } else {
                setActionResult(result);
            }
        });
    };

    const addInventory = (foodId: string) => {
        startTransition(async () => {
            setActionResult(null);
            const result = await addInventoryAction(foodId);

            if (result.ok) {
                sonner.success('在庫を追加しました');
            } else {
                setActionResult(result);
            }
        });
    };

    return {
        createFood,
        updateFood,
        deleteFood,
        addInventory,
        isPending,
    };
};
