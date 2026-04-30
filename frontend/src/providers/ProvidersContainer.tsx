'use client';

import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { ErrorModal } from '@/shared/components/errors/ErrorModal';

type Props = {
    children: ReactNode;
};

/**
 * グローバルProvider群
 */
export const Providers = ({ children }: Props) => {
    return (
        <>
            {children}
            <ErrorModal />
            <Toaster position="top-right" richColors closeButton />
        </>
    );
};
