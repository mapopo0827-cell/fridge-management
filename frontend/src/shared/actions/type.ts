export type ActionSuccess<T = void> = {
    ok: true;
    data: T;
};

export type ActionError = {
    ok: false;
    status?: number;
    messages: string[];
};

export type ActionResult<T = void> = ActionSuccess<T> | ActionError;
