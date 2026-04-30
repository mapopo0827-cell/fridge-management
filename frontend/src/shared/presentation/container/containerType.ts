import type { ContainerType } from '@/__generated__/model';

interface ContainerTypeView {
    label: string;
    badgeClass: string;
}

/**
 * ContainerTypeをUI表示用に変換するマッピング
 */
export const CONTAINER_TYPE_VIEW_MAP: Record<ContainerType, ContainerTypeView> = {
    fridge: {
        label: '冷蔵',
        badgeClass: 'bg-blue-100 text-blue-800',
    },
    freezer: {
        label: '冷凍',
        badgeClass: 'bg-cyan-100 text-cyan-800',
    },
    room: {
        label: '常温',
        badgeClass: 'bg-amber-100 text-amber-800',
    },
};
