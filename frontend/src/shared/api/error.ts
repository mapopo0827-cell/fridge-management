import type { ApiResult } from '@/shared/api/type';

export function validationError(message: string, field?: string): ApiResult<never> {
    return {
        ok: false,
        status: 422,
        message,
        errors: field ? { [field]: [message] } : undefined,
    };
}