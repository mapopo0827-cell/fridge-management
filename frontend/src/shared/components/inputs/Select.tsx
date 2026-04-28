'use client';

import { get, useFormContext, type FieldError, type FieldValues } from 'react-hook-form';
import { cn } from '@/shared/utils/style';
import { Error } from '@/shared/components';
import { inputVariants } from '@/shared/designs/variants/input';
import type { StrictSelectProps } from '@/shared/designs/types';
import type { FormFieldProps } from '@/shared/designs/types';

type SelectOption = {
    value: string | number;
    label: string;
};

type Props<T extends FieldValues> = StrictSelectProps & FormFieldProps<T> & {
    options: SelectOption[];
};

export const Select = <T extends FieldValues>({
    name,
    label,
    options,
    unstableClassName,
    ...props
}: Props<T>) => {
    const { register, formState: { errors } } = useFormContext<T>();
    const fieldError = get(errors, name) as FieldError | undefined;

    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-base font-medium">{label}</label>
            <select
                {...register(name)}
                {...props}
                className={cn(
                    inputVariants({ variant: fieldError ? 'error' : 'default' }),
                    unstableClassName
                )}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
            {fieldError && <Error error={fieldError}></Error>}
        </div>
    );
};
