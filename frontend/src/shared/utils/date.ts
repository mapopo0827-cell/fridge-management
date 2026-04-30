/**
 * 賞味期限までの残日数を計算する
 */
export const calcDaysUntilExpiry = (
    expiredAt: string | null | undefined,
): number | null => {
    if (expiredAt == null) return null;

    const now = new Date();
    const expiry = new Date(expiredAt);

    const diffMs = expiry.getTime() - now.getTime();

    return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
};
