/**
 * Server Action 成功レスポンス
 */
export type ActionSuccess<T = void> = {
    ok: true;
    data: T;
};

/**
 * Server Action エラーレスポンス
 */
export type ActionError = {
    ok: false;
    status?: number;
    messages: string[];
};

/**
 * Server Action 共通レスポンス型
 */
export type ActionResult<T = void> = ActionSuccess<T> | ActionError;
