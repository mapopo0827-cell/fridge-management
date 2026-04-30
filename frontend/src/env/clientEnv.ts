import { NODE_ENV } from '@/env/shared';

const DEFAULT_API_TIMEOUT_MS = 30_000;

export interface ClientEnv {
    /** ブラウザ向けBFF APIエンドポイント */
    BFF_API_PATH: string;
    /** APIタイムアウト(ms) */
    API_TIMEOUT: number;
    /** 実行環境 */
    NODE_ENV: typeof NODE_ENV;
}

/**
 * クライアント側環境変数の取得
 */
export function getClientEnv(): ClientEnv {
    return {
        BFF_API_PATH:
            process.env.NEXT_PUBLIC_BFF_API_PATH ?? '/proxy',

        API_TIMEOUT: parseApiTimeout(
            process.env.NEXT_PUBLIC_API_TIMEOUT,
        ),

        NODE_ENV,
    };
}

/**
 * APIタイムアウト値のパース（不正値はデフォルトへフォールバック）
 */
function parseApiTimeout(raw?: string): number {
    const n = raw ? Number(raw) : DEFAULT_API_TIMEOUT_MS;
    return Number.isInteger(n) && n > 0 ? n : DEFAULT_API_TIMEOUT_MS;
}
