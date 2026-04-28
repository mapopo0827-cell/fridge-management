import 'server-only';

export interface ServerEnv {
    /** サーバー専用: 内部 API URL */
    INTERNAL_API_URL: string;
}

export function getServerEnv(): ServerEnv {
    const internalApiUrl = requireEnvRaw(
        process.env,
        'INTERNAL_API_URL',
    );

    // フォーマットを検証
    new URL(internalApiUrl);

    return {
        INTERNAL_API_URL: internalApiUrl,
    };
}

function requireEnvRaw(
    env: Record<string, string | undefined>,
    name: string,
): string {
    const value = env[name];
    if (!value) {
        throw new Error(`環境変数 ${name} が設定されていません`);
    }
    return value;
}