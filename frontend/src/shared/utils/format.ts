const JAPANESE_LOCALE = 'ja-JP';

/** 空表示 */
export const EMPTY_VALUE_TEXT = '-';

const isNil = (v: unknown): v is null | undefined => v == null;

const formatLocalDate = (
    date: Date,
    options: Intl.DateTimeFormatOptions
): string =>
    date.toLocaleDateString(JAPANESE_LOCALE, options);

const formatLocalTime = (
    date: Date,
    options: Intl.DateTimeFormatOptions
): string =>
    date.toLocaleTimeString(JAPANESE_LOCALE, options);

/** 日付フォーマット（YYYY-MM-DD） */
export const formatDate = (
    dateStr: string | null | undefined
): string => {
    if (isNil(dateStr)) return EMPTY_VALUE_TEXT;
    return dateStr;
};

/** 日本語日付フォーマット */
export const formatJapaneseDate = (date: Date): string =>
    formatLocalDate(date, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

/** HH:mm（日本語ロケール） */
export const formatJapaneseHourMinute = (date: Date): string =>
    formatLocalTime(date, { hour: '2-digit', minute: '2-digit' });

/** 数量フォーマット */
export const formatQuantity = (
    quantity: number | null | undefined
): string => {
    if (isNil(quantity)) return EMPTY_VALUE_TEXT;
    return quantity.toLocaleString(JAPANESE_LOCALE);
};
