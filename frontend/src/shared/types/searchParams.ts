/**
 * URLクエリパラメータの共通型
 * Next.js App RouterのsearchParamsを想定
 */
export type RawSearchParams = Record<string, string | string[] | undefined>;

/**
 * Next.js 16以降では searchParams が Promise で渡されるため、
 * アプリ内部では統一して Promise 型として扱う
 */
export type RawSearchParamsInput = Promise<RawSearchParams>;

/**
 * searchParamsのPromiseを解決して正規化するユーティリティ
 * // TODO パラメータの呼び出しをすべてこれに統一
 */
export async function resolveRawSearchParams(
    input: RawSearchParamsInput,
): Promise<RawSearchParams> {
    return input;
}
