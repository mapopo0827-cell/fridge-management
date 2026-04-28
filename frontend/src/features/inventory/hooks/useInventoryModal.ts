'use client';

import { useModalState } from '@/shared/hooks/useModalState';

export const useInventoryModal = () => {
    const modal = useModalState<never>();

    return {
        open: modal.isOpen,
        openCreate: modal.openCreate,
        close: modal.close,
    };
};