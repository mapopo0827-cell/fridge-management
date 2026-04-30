'use client';

import { useModalState } from '@/shared/hooks/useModalState';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';

export const useInventoryModal = () => {
    const modal = useModalState<InventoryListItem>();

    return {
        open: modal.isOpen,
        mode: modal.mode,
        target: modal.target,
        openCreate: modal.openCreate,
        openEdit: modal.openEdit,
        close: modal.close,
    };
};