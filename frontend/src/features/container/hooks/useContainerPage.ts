'use client';

import { useRouter } from 'next/navigation';
import type { ContainerStoreBodyBody, PageInfo } from '@/__generated__/model';
import { useContainerCommands } from '@/features/container/hooks/useContainerCommands';
import { useContainerModal } from '@/features/container/hooks/useContainerModal';
import { useContainerTable } from '@/features/container/hooks/useContainerTable';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';

interface UseContainerPageParams {
    containers: ContainerListItem[];
    pageInfo: PageInfo;
}

export const useContainerPage = ({ containers, pageInfo }: UseContainerPageParams) => {
    const router = useRouter();
    const modal = useContainerModal();
    const table = useContainerTable({ containers, pageInfo });
    const { createContainer, updateContainer, deleteContainer, isPending } = useContainerCommands();

    const handleSubmit = async (data: ContainerStoreBodyBody) => {
        let ok = false;

        if (modal.isEdit && modal.target) {
            ok = await updateContainer(modal.target.id, data);
        } else {
            ok = await createContainer(data);
        }

        if (!ok) return;

        modal.close();
        router.refresh();
    };

    return {
        containers,
        pageInfo,
        table,
        modal,
        isPending,
        actions: {
            openCreate: modal.openCreate,
            openEdit: modal.openEdit,
            deleteContainer,
            handleSubmit,
        },
    };
};