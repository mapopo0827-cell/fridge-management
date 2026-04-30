export type ExpiryStatus = 'safe' | 'warning' | 'danger' | 'unknown';

export type BadgeIntent = 'success' | 'warning' | 'danger' | 'default';

interface ExpiryStatusView {
    label: string;
    intent: BadgeIntent;
    barClass: string;
}

/**
 * 期限判定の閾値設定
 */
const EXPIRY_THRESHOLDS = {
    warningDays: 3,
} as const;

/**
 * 残日数から期限ステータスへ変換
 */
export const resolveExpiryStatus = (days: number | null): ExpiryStatus => {
    if (days === null) return 'unknown';

    if (days < 0) return 'danger';

    if (days <= EXPIRY_THRESHOLDS.warningDays) return 'warning';

    return 'safe';
};

/**
 * ExpiryStatusをUI表示用に変換するマッピング
 */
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