import type {
    RegisterEmailRequest,
    RegisterPasswordRequest,
    PasswordResetRequest,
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

/**
 * パスワードリセット画面ViewModel
 */
export interface PasswordResetPageViewModel {
    onSubmit: (data: PasswordResetFormValues) => Promise<void>;
    isSent: boolean;
}
