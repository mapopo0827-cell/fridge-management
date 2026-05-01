const JSON_HEADERS = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
};

/**
 * JSONリクエスト用ヘッダーを作成する
 */
export function withJsonHeaders(extra?: HeadersInit): HeadersInit {
    return {
        ...JSON_HEADERS,
        ...extra,
    };
}

/**
 * Bearer認証ヘッダーを付与する
 */
export function withBearerToken(
    token: string | null,
    extra?: HeadersInit,
): HeadersInit {
    return {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...extra,
    };
}
