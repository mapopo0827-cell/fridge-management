import { getServerEnv } from '@/env';

/**
 * 内部APIリクエストURL生成
 */
export function buildRequestUrl(path: string): string {
    const { INTERNAL_API_URL } = getServerEnv();
    return `${INTERNAL_API_URL}${path}`;
}
