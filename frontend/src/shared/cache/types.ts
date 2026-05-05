export type CacheTag = string & {
    readonly __cacheTagBrand: unique symbol;
};
