'use client';

import * as React from 'react';
import { useFormContext } from 'react-hook-form';
import { Button, type Props as ButtonComponentProps } from '@/shared/components/buttons/Button';
import { Spinner } from '@/shared/components/states/Spinner';

type SubmitButtonBase = {
    children: React.ReactNode;
    loadingText?: string;
};

export type Props = Omit<ButtonComponentProps, 'type' | 'asChild'> & SubmitButtonBase;

export const SubmitButton = React.forwardRef<HTMLButtonElement, Props>(
    (
        {
            children,
            loadingText = '送信中…',
            disabled: disabledProp,
            unstableClassName,
            variant,
            size,
            ...rest
        },
        ref
    ) => {
        const { formState } = useFormContext();
        const isSubmitting = formState.isSubmitting;
        const disabled = disabledProp ?? isSubmitting;

        return (
            <Button
                ref={ref}
                type="submit"
                unstableClassName={unstableClassName}
                disabled={disabled}
                variant={variant}
                size={size}
                {...rest}
            >
                {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                        <Spinner />
                        <span>{loadingText}</span>
                    </div>
                ) : (
                    children
                )}
            </Button>
        );
    }
);

SubmitButton.displayName = "SubmitButton";