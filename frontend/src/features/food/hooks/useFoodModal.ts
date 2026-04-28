'use client';

import { useMemo } from 'react';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import { useModalState } from '@/shared/hooks/useModalState';
import type { FoodFormValues } from '@/features/food/ui/components/FoodFormModal';

export const useFoodModal = () => {
    const modal = useModalState<FoodListItem>();

    const defaultValues: FoodFormValues | undefined = useMemo(() => (
        modal.mode === 'edit' && modal.target
            ? { name: modal.target.name, categoryId: modal.target.categoryId }
            : undefined
    ), [modal.mode, modal.target]);

    return {
        mode: modal.mode,
        target: modal.target,
        open: modal.isOpen,
        isEdit: modal.mode === 'edit' && !!modal.target,
        openCreate: modal.openCreate,
        openEdit: modal.openEdit,
        close: modal.close,
        defaultValues,
    };
};