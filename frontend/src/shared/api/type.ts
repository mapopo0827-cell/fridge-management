/** API 成功 */
export type ApiOk<T> = {
    ok: true;
    data: T;
};

/** API エラー */
export type ApiErr = {
    ok: false;
    status: number;
    message: string;
    errors?: Record<string, string[]>;
};

/** serverFetch の戻り値 */
export type ApiResult<T> = ApiOk<T> | ApiErr;

