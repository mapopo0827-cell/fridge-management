'use client';

import type { ReactNode } from 'react';
import { Toaster } from 'sonner';
import { ErrorModal } from '@/shared/components/errors/ErrorModal';
import { ThemeHydration } from '@/providers/ThemeHydration';
import type { ThemeMode } from '@/shared/stores/themeStore';

type Props = {
    children: ReactNode;
    initialTheme: ThemeMode;
};

// TODO:移動かなぁ
export const Providers = ({ children, initialTheme }: Props) => {
    return (
        <>
            <ThemeHydration initialTheme={initialTheme} />
            {children}
            <ErrorModal />
            <Toaster position="top-right" richColors closeButton />
        </>
    );
};
