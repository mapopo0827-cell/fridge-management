import type { ApiResult } from '@/shared/api/contract/api-result';

/**
 * バリデーションエラーレスポンス生成
 */
export function validationError(
    message: string,
    field?: string,
): ApiResult<never> {
    return {
        ok: false,
        status: 422,
        message,
        errors: field ? { [field]: [message] } : undefined,
    };
}
