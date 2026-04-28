'use client';

import { useRouter } from 'next/navigation';
import type { FoodStoreBodyBody, PageInfo } from '@/__generated__/model';
import { useFoodCommands } from '@/features/food/hooks/useFoodCommands';
import { useFoodModal } from '@/features/food/hooks/useFoodModal';
import { useFoodTable } from '@/features/food/hooks/useFoodTable';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';

interface UseFoodPageParams {
    foods: FoodListItem[];
    pageInfo: PageInfo;
}

export const useFoodPage = ({ foods, pageInfo }: UseFoodPageParams) => {
    const router = useRouter();
    const modal = useFoodModal();
    const table = useFoodTable({ foods, pageInfo });
    const { createFood, updateFood, deleteFood, addInventory, isPending } = useFoodCommands();

    const handleSubmit = async (data: FoodStoreBodyBody) => {
        let ok = false;

        if (modal.isEdit && modal.target) {
            ok = await updateFood(modal.target.id, data);
        } else {
            ok = await createFood(data);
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
        actions: {
            openCreate: modal.openCreate,
            openEdit: modal.openEdit,
            deleteFood,
            addInventory,
            handleSubmit,
        },
    };
};
