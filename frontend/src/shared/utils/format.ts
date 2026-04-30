/**
 * アプリ全体で使用するロケール設定
 */
const JAPANESE_LOCALE = 'ja-JP';

/**
 * 空値表示の統一表現
 */
export const EMPTY_VALUE_TEXT = '-';

/**
 * null / undefined 判定ユーティリティ
 */
const isNil = (v: unknown): v is null | undefined => v == null;

/**
 * 日付として正規化する
 */
const normalizeDate = (value: unknown): Date | null => {
    if (isNil(value)) return null;

    const date = value instanceof Date ? value : new Date(value as string);

    if (isNaN(date.getTime())) return null;

    return date;
};

/**
 * 日付のローカルフォーマット
 */
const formatLocalDate = (
    date: Date,
    options: Intl.DateTimeFormatOptions
): string => date.toLocaleDateString(JAPANESE_LOCALE, options);

/**
 * 時刻のローカルフォーマット
 */
const formatLocalTime = (
    date: Date,
    options: Intl.DateTimeFormatOptions
): string => date.toLocaleTimeString(JAPANESE_LOCALE, options);

/**
 * 日付フォーマット（YYYY-MM-DD形式）
 */
export const formatDate = (
    dateStr: string | Date | null | undefined
): string => {
    const date = normalizeDate(dateStr);
    if (!date) return EMPTY_VALUE_TEXT;

    return formatLocalDate(date, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    });
};

/**
 * 日本語形式の日付表示
 */
export const formatJapaneseDate = (
    date: string | Date | null | undefined
): string => {
    const d = normalizeDate(date);
    if (!d) return EMPTY_VALUE_TEXT;

    return formatLocalDate(d, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

/**
 * 時刻表示（HH:mm）
 */
export const formatJapaneseHourMinute = (
    date: string | Date | null | undefined
): string => {
    const d = normalizeDate(date);
    if (!d) return EMPTY_VALUE_TEXT;

    return formatLocalTime(d, {
        hour: '2-digit',
        minute: '2-digit',
    });
};
