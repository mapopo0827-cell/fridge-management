export type RuntimeEnv = 'development' | 'production' | 'test';

/**
 * 実行環境
 * NOTE: Node.jsのNODE_ENVを型安全にラップ
 */
export const NODE_ENV: RuntimeEnv =
    (process.env.NODE_ENV as RuntimeEnv) ?? 'development';

/**
 * 本番環境判定
 */
export const isProduction = NODE_ENV === 'production';

/**
 * 開発環境判定
 */
export const isDevelopment = NODE_ENV === 'development';

/**
 * テスト環境判定
 */
export const isTest = NODE_ENV === 'test';
