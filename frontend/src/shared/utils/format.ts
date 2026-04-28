const JAPANESE_LOCALE = 'ja-JP';

/** 空表示 */
export const EMPTY_VALUE_TEXT = '-';

const isNil = (v: unknown): v is null | undefined => v == null;

const normalizeDate = (value: unknown): Date | null => {
    if (isNil(value)) return null;

    const date = value instanceof Date ? value : new Date(value as string);

    if (isNaN(date.getTime())) return null;

    return date;
};

const formatLocalDate = (
    date: Date,
    options: Intl.DateTimeFormatOptions
): string => date.toLocaleDateString(JAPANESE_LOCALE, options);

const formatLocalTime = (
    date: Date,
    options: Intl.DateTimeFormatOptions
): string => date.toLocaleTimeString(JAPANESE_LOCALE, options);

/** 日付フォーマット（YYYY-MM-DD） */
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

/** 日本語日付フォーマット */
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

/** HH:mm（日本語ロケール） */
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
