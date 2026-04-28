'use client';

import { ErrorFallback } from '@/shared/components/errors/ErrorFallback';

interface Props {
    error: Error & { digest?: string };
    reset: () => void;
}

export const PageError = ({ error, reset }: Props) => {
    return <ErrorFallback error={error} onRetry={reset} />;
};