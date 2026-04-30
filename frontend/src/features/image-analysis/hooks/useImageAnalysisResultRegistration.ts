'use client';

import { useEffect, useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { toast as sonner } from 'sonner';
import type { CategoryResponse, ContainerResponse, FoodResponse } from '@/__generated__/model';
import { validationSchemas } from '@/__generated__/zod.validation';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import type { ActionResult } from '@/shared/actions/type';
import { createFoodAction } from '@/features/food/server/foodAction';
import { createInventoryAction } from '@/features/inventory/server/actions/inventoryAction';
import {
    loadImageAnalysisRegisterMasterAction,
    type AnalysisCandidateItem,
} from '@/features/image-analysis/server/imageAnalysisAction';
import {
    imageAnalysisStore,
    selectImageAnalysisResultItems,
    selectImageAnalysisResultModalOpen,
} from '@/features/image-analysis/store/imageAnalysisStore';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';

interface ImageAnalysisRegistrationItem {
    id: string;
    name: string;
    categoryId: string;
    quantity: number;
}

export interface ImageAnalysisResultFormValues {
    containerId: string;
    items: ImageAnalysisRegistrationItem[];
}

const createEditableItems = (items: AnalysisCandidateItem[]): ImageAnalysisRegistrationItem[] =>
    items.map((item, index) => ({
        id: `${item.name}-${index}`,
        name: item.name,
        categoryId: '',
        quantity: Math.max(1, item.quantity),
    }));

export const useImageAnalysisResultRegistration = () => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [actionResult, setActionResult] = useState<ActionResult | null>(null);
    const [foods, setFoods] = useState<FoodResponse[]>([]);
    const [categories, setCategories] = useState<CategoryResponse[]>([]);
    const [containers, setContainers] = useState<ContainerResponse[]>([]);
    const [defaultUnitId, setDefaultUnitId] = useState<string | null>(null);
    const [initialValues, setInitialValues] = useState<ImageAnalysisResultFormValues>({
        containerId: '',
        items: [],
    });

    const isOpen = imageAnalysisStore(selectImageAnalysisResultModalOpen);
    const resultItems = imageAnalysisStore(selectImageAnalysisResultItems);
    const setResultModalOpen = imageAnalysisStore((store) => store.setResultModalOpen);
    const resetCompletedEvent = imageAnalysisStore((store) => store.resetCompletedEvent);
    const reset = imageAnalysisStore((store) => store.reset);

    useActionErrorHandler(actionResult);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        startTransition(async () => {
            const result = await loadImageAnalysisRegisterMasterAction();

            if (!result.ok) {
                setActionResult(result);
                return;
            }

            setFoods(result.data.foods);
            setCategories(result.data.categories);
            setContainers(result.data.containers);
            setDefaultUnitId(result.data.defaultUnitId);
            setInitialValues({
                containerId: result.data.containers[0]?.id ?? '',
                items: createEditableItems(resultItems),
            });
        });
    }, [isOpen, resultItems, startTransition]);

    const categoryOptions = useMemo<CategorySelectOption[]>(() =>
        categories.map((category) => ({
            label: category.name,
            value: category.id,
        })),
        [categories]);

    const close = () => {
        setResultModalOpen(false);
        resetCompletedEvent();
    };

    const submit = (values: ImageAnalysisResultFormValues) => {
        startTransition(async () => {
            setActionResult(null);

            const nextFoods = [...foods];

            for (const item of values.items) {
                const name = item.name.trim();
                const categoryId = item.categoryId;

                let targetFood = nextFoods.find((food) => {
                    if (food.name !== name) {
                        return false;
                    }

                    return food.categoryId === categoryId;
                });

                if (!targetFood) {
                    const foodPayload = {
                        name,
                        categoryId,
                        containerId: values.containerId,
                    };

                    const foodParse = validationSchemas.FoodStoreRequest.safeParse(foodPayload);
                    if (!foodParse.success) {
                        setActionResult({ ok: false, messages: foodParse.error.issues.map((i) => i.message) });
                        return;
                    }

                    const foodResult = await createFoodAction(foodParse.data);

                    if (!foodResult.ok) {
                        setActionResult(foodResult);
                        return;
                    }

                    targetFood = foodResult.data;
                    nextFoods.push(targetFood);
                }

                const inventoryPayload = {
                    foodId: targetFood.id,
                    containerId: values.containerId,
                    unitId: defaultUnitId,
                    quantity: item.quantity,
                };

                const inventoryParse = validationSchemas.InventoryStoreRequest.safeParse(inventoryPayload);
                if (!inventoryParse.success) {
                    setActionResult({ ok: false, messages: inventoryParse.error.issues.map((i) => i.message) });
                    return;
                }

                const inventoryResult = await createInventoryAction(inventoryParse.data);

                if (!inventoryResult.ok) {
                    setActionResult(inventoryResult);
                    return;
                }
            }

            setFoods(nextFoods);
            sonner.success('在庫を登録しました');
            close();
            reset();
            router.refresh();
        });
    };

    return {
        isOpen,
        initialValues,
        categoryOptions,
        containers,
        isPending,
        close,
        submit,
    };
};
