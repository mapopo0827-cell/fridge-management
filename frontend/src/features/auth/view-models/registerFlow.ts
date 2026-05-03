import type {
    RegisterEmailRequest,
    RegisterPasswordRequest,
    PasswordResetRequest,
    PasswordResetExecuteRequest,
} from '@/__generated__/model';

export type RegisterPasswordFormValues = Pick<
    RegisterPasswordRequest,
    'password' | 'password_confirmation'
>;

// TODO: 画面ごとに分けるべきかも

export interface RegisterEmailPageViewModel {
    onSubmit: (data: RegisterEmailRequest) => Promise<void>;
}

export interface RegisterVerifyPageViewModel {
    isVerifying: boolean;
}

export interface RegisterPasswordPageViewModel {
    onSubmit: (data: RegisterPasswordFormValues) => Promise<void>;
}

/**
 * パスワードリセットフォーム入力値
 */
export type PasswordResetFormValues = Pick<
    PasswordResetRequest,
    'email'
>;

export type PasswordResetExecuteFormValues = Pick<
    PasswordResetExecuteRequest,
    'password' | 'password_confirmation'
>;

/**
 * パスワードリセット画面ViewModel
 */
export interface PasswordResetExecutePageViewModel {
    onSubmit: (data: PasswordResetExecuteFormValues) => Promise<void>;
    token: string;
    email: string;
    isReady: boolean;
    isCompleted: boolean;
}

export interface PasswordResetRequestPageViewModel {
    onSubmit: (data: PasswordResetFormValues) => Promise<void>;
    isSent: boolean;
}
