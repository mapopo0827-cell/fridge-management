import type { EventType } from '@/__generated__/model';

interface EventTypeBadgeView {
    label: string;
    badgeClass: string;
}

export const EVENT_TYPE_MAP: Record<EventType, EventTypeBadgeView> = {
    created: {
        label: '登録',
        badgeClass: 'bg-green-100 text-green-800',
    },
    consumed: {
        label: '消費',
        badgeClass: 'bg-blue-100 text-blue-800',
    },
    moved: {
        label: '移動',
        badgeClass: 'bg-purple-100 text-purple-800',
    },
    expired: {
        label: '期限切れ',
        badgeClass: 'bg-red-100 text-red-800',

    },
    discarded: {
        label: '廃棄',
        badgeClass: 'bg-gray-100 text-gray-800',
    },
    deleted: {
        label: '削除',
        badgeClass: 'bg-red-100 text-red-800',
    },
};