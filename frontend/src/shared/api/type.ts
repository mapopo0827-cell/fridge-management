/** 
 * API成功レスポンス
 */
export type ApiSuccess<T> = {
    ok: true;
    data: T;
};

/** 
 * APIエラーレスポンス
 */
export type ApiError = {
    ok: false;
    status: number;
    message: string;
    errors?: Record<string, string[]>;
};

/** 
 * APIレスポンス共通型 
 */
export type ApiResult<T> = ApiSuccess<T> | ApiError;
