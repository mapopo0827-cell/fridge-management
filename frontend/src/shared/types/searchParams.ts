// URL のクエリパラメータ
export type RawSearchParams = Record<string, string | string[] | undefined>;

// Next.js 16 では searchParams が Promise として渡されるため、
// 旧形式との互換のため両方を受け取れる型にする。
export type RawSearchParamsInput = RawSearchParams | Promise<RawSearchParams>;

export async function resolveRawSearchParams(
    input: RawSearchParamsInput,
): Promise<RawSearchParams> {
    return await input;
}
