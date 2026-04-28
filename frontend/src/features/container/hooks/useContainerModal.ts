'use client';

import { useMemo } from 'react';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import { useModalState } from '@/shared/hooks/useModalState';
import type { ContainerFormValues } from '@/features/container/ui/components/ContainerFormModal';

export const useContainerModal = () => {
    const modal = useModalState<ContainerListItem>();

    const defaultValues: ContainerFormValues | undefined = useMemo(() => (
        modal.mode === 'edit' && modal.target
            ? { name: modal.target.name, type: modal.target.type }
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