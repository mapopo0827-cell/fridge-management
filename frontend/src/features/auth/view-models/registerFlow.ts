import type {
    RegisterEmailRequest,
    RegisterPasswordRequest,
} from '@/__generated__/model';

export type RegisterPasswordFormValues = Pick<
    RegisterPasswordRequest,
    'password' | 'password_confirmation'
>;

export interface RegisterEmailPageViewModel {
    onSubmit: (data: RegisterEmailRequest) => Promise<void>;
}

export interface RegisterVerifyPageViewModel {
    isVerifying: boolean;
}

export interface RegisterPasswordPageViewModel {
    onSubmit: (data: RegisterPasswordFormValues) => Promise<void>;
}
