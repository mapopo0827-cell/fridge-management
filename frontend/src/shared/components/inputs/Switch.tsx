'use client';

import { useFormContext, type FieldError, type FieldValues } from 'react-hook-form';
import { cn } from '@/shared/utils/style';
import { Error } from '@/shared/components';
import { switchTrackVariants } from '@/shared/designs/variants/input';
import type { StrictInputProps } from '@/shared/designs/types';
import type { FormFieldProps } from '@/shared/designs/types';

type Props<T extends FieldValues> = StrictInputProps & FormFieldProps<T>;

export const Switch = <T extends FieldValues>({
    name,
    label,
    unstableClassName,
    ...props
}: Props<T>) => {
    const { register, formState: { errors } } = useFormContext<T>();
    const fieldError = errors[name] as FieldError | undefined;

    return (
        <div className="flex items-center gap-2">
            <label className="relative inline-flex items-center cursor-pointer">
                <input
                    type="checkbox"
                    {...register(name)}
                    {...props}
                    className="sr-only peer"
                />
                <div
                    className={cn(
                        switchTrackVariants(),
                        fieldError && 'ring-1 ring-red-500',
                        unstableClassName
                    )}
                />
                <span className="ml-3 text-base font-medium">{label}</span>
            </label>
            {fieldError && <Error error={fieldError}></Error>}
        </div>
    );
};
