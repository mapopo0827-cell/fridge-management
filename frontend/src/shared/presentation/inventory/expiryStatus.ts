export type ExpiryStatus = 'safe' | 'warning' | 'danger' | 'unknown';

export type BadgeIntent = 'success' | 'warning' | 'danger' | 'default';

interface ExpiryStatusView {
    label: string;
    intent: BadgeIntent;
    barClass: string;
}

const EXPIRY_THRESHOLDS = {
    warningDays: 3,
} as const;

export const resolveExpiryStatus = (days: number | null): ExpiryStatus => {
    if (days === null) return 'unknown';

    if (days < 0) return 'danger';

    if (days <= EXPIRY_THRESHOLDS.warningDays) return 'warning';

    return 'safe';
};

export const EXPIRY_STATUS_VIEW_MAP: Record<ExpiryStatus, ExpiryStatusView> = {
    safe: {
        label: '期限内',
        intent: 'success',
        barClass: 'bg-transparent',
    },
    warning: {
        label: '期限間近',
        intent: 'warning',
        barClass: 'bg-amber-400',
    },
    danger: {
        label: '期限切れ',
        intent: 'danger',
        barClass: 'bg-rose-400',
    },
    unknown: {
        label: '-',
        intent: 'default',
        barClass: 'bg-transparent',
    },
};

export const getExpiryStatusView = (
    status: ExpiryStatus | null | undefined,
): ExpiryStatusView => {
    return EXPIRY_STATUS_VIEW_MAP[status ?? 'unknown'] ?? EXPIRY_STATUS_VIEW_MAP.unknown;
};
