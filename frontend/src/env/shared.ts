export type RuntimeEnv = 'development' | 'production' | 'test';

export const NODE_ENV: RuntimeEnv =
    (process.env.NODE_ENV as RuntimeEnv) ?? 'development';

export const isProduction = NODE_ENV === 'production';
export const isDevelopment = NODE_ENV === 'development';
export const isTest = NODE_ENV === 'test';