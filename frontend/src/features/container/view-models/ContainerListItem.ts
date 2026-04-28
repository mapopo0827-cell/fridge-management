import type { ContainerType } from '@/__generated__/model';

export interface ContainerListItem {
    id: string;
    name: string;
    type: ContainerType;
    typeLabel: string;
    typeColor: string;
    createdAt: string;
}
