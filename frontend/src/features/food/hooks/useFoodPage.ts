'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { FoodStoreBodyBody, PageInfo } from '@/__generated__/model';
import { useFoodCommands } from '@/features/food/hooks/useFoodCommands';
import { useFoodModal } from '@/features/food/hooks/useFoodModal';
import { useFoodTable } from '@/features/food/hooks/useFoodTable';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import type { FoodFormValues } from '@/features/food/ui/components/FoodFormModal';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';

interface UseFoodPageParams {
    foods: FoodListItem[];
    pageInfo: PageInfo;
    containers: CategorySelectOption[];
}

export const useFoodPage = ({ foods, pageInfo, containers }: UseFoodPageParams) => {
    const router = useRouter();
    const modal = useFoodModal();
    const table = useFoodTable({ foods, pageInfo });
    const { createFood, updateFood, deleteFood, addInventory, isPending } = useFoodCommands();
    const [selectedContainerId, setSelectedContainerId] = useState(containers[0]?.value ?? '');

    const handleSubmit = async (data: FoodFormValues) => {
        let ok = false;

        if (modal.isEdit && modal.target) {
            ok = await updateFood(modal.target.id, data);
        } else {
            const payload: FoodStoreBodyBody = {
                ...data,
                containerId: selectedContainerId,
            };

            ok = await createFood(payload);
        }

        if (!ok) return;

        modal.close();
        router.refresh();
    };

    return {
        foods,
        pageInfo,
        table,
        modal,
        isPending,
        selectedContainerId,
        actions: {
            openCreate: modal.openCreate,
            openEdit: modal.openEdit,
            deleteFood,
            addInventory,
            handleSubmit,
            setSelectedContainerId,
        },
    };
};
