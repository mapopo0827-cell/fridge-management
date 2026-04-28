import type { ContainerResponse } from '@/__generated__/model';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import { CONTAINER_TYPE_VIEW_MAP } from '@/shared/presentation/container/containerType';

export const buildContainerListItemViewModel = (
    containers: ContainerResponse[],
): ContainerListItem[] => {
    return containers.map((container) => {
        const badge = CONTAINER_TYPE_VIEW_MAP[container.type];
        return {
            id: container.id,
            name: container.name,
            type: container.type,
            typeLabel: badge.label,
            typeColor: badge.badgeClass,
            createdAt: container.createdAt,
        };
    });
};
