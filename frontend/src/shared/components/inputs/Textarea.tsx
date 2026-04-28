'use client';

import { useFormContext, type FieldError, type FieldValues } from 'react-hook-form';
import { cn } from '@/shared/utils/style';
import { Error } from '@/shared/components';
import { inputVariants } from '@/shared/designs/variants/input';
import type { StrictTextareaProps } from '@/shared/designs/types';
import type { FormFieldProps } from '@/shared/designs/types';

type Props<T extends FieldValues> = StrictTextareaProps & FormFieldProps<T>;

export const Textarea = <T extends FieldValues>({
    name,
    label,
    unstableClassName,
    ...props
}: Props<T>) => {
    const { register, formState: { errors } } = useFormContext<T>();
    const fieldError = errors[name] as FieldError | undefined;

    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-base font-medium">{label}</label>
            <textarea
                {...register(name)}
                {...props}
                className={cn(
                    inputVariants({ variant: fieldError ? 'error' : 'default' }),
                    'h-auto',
                    unstableClassName
                )}
            />
            {fieldError && <Error error={fieldError}></Error>}
        </div>
    );
};
