import 'server-only';

export interface ServerEnv {
    /** サーバー内部APIのベースURL */
    INTERNAL_API_URL: string;
}

/**
 * サーバー側環境変数の取得
 */
export function getServerEnv(): ServerEnv {
    const internalApiUrl = requireEnvRaw(
        process.env,
        'INTERNAL_API_URL',
    );

    // URL形式の妥当性保証
    new URL(internalApiUrl);

    return {
        INTERNAL_API_URL: internalApiUrl,
    };
}

/**
 * 必須環境変数の取得（未設定時は例外）
 */
function requireEnvRaw(
    env: Record<string, string | undefined>,
    name: string,
): string {
    const value = env[name];
    if (!value) {
        throw new Error(`環境変数 ${name} が未設定です`);
    }
    return value;
}
