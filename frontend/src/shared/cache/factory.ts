import type { CacheTag } from './types';

export const createCache = <T extends string>(domain: T) => {
    const prefix = domain;

    const tag = (value: string): CacheTag =>
        value as CacheTag;

    return {
        list: tag(`${prefix}:list`),

        detail: (id: string) =>
            tag(`${prefix}:detail:${id}`),

        query: (key: string) =>
            tag(`${prefix}:query:${key}`),
    };
};
