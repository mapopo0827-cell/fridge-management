import { getServerEnv } from '@/env';

export function buildRequestUrl(path: string): string {
    const { INTERNAL_API_URL } = getServerEnv();
    return `${INTERNAL_API_URL}${path}`;
}