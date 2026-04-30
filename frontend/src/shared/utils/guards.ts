/**
 * object型として扱えるかを判定する型ガード
 */
export const isRecord = (
    value: unknown
): value is Record<string, unknown> =>
    typeof value === 'object' && value !== null;

/**
 * 空文字を除外したstringかどうか判定する型ガード
 */
export const isNonEmptyString = (
    value: unknown
): value is string =>
    typeof value === 'string' && value.trim().length > 0;
