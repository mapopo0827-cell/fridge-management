'use client';

import { useFormContext, type FieldError, type FieldValues } from 'react-hook-form';
import { cn } from '@/shared/utils/style';
import { checkableVariants } from '@/shared/designs/variants/input';
import type { StrictInputProps } from '@/shared/designs/types';
import type { FormFieldProps } from '@/shared/designs/types';

type Props<T extends FieldValues> = StrictInputProps & FormFieldProps<T> & {
    value: string | number;
};

export const Radio = <T extends FieldValues>({
    name,
    label,
    value,
    unstableClassName,
    ...props
}: Props<T>) => {
    const {
        register,
        formState: { errors },
    } = useFormContext<T>();

    const fieldError = errors[name] as FieldError | undefined;

    return (
        <div className="flex flex-col">
            <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                    type="radio"
                    {...register(name)}
                    {...props}
                    value={value}
                    className={cn(
                        checkableVariants(),
                        fieldError && 'border-red-500',
                        unstableClassName
                    )}
                />
                <span className="text-base font-medium">{label}</span>
            </label>
        </div>
    );
};
