import 'server-only';

import { getServerEnv } from '@/env/serverEnv';

/**
 * 内部APIリクエストURL生成（server専用）
 */
export function buildServerRequestUrl(path: string): string {
    const { INTERNAL_API_URL } = getServerEnv();
    return `${INTERNAL_API_URL}${path}`;
}