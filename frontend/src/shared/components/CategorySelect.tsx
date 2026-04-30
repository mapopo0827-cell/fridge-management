'use client';

import { Controller, get, useFormContext, type FieldError, type FieldValues } from 'react-hook-form';
import { cn } from '@/shared/utils/style';
import { Error } from '@/shared/components';
import { inputVariants } from '@/shared/designs/variants/input';
import type { FormFieldProps, StrictSelectProps } from '@/shared/designs/types';

export type CategorySelectOption = {
    label: string;
    value: string;
};

type Props<T extends FieldValues> = StrictSelectProps & FormFieldProps<T> & {
    options: CategorySelectOption[];
    placeholder?: string;
};

// TODO: カテゴリ以外に使えるようにリファクタリング
export const CategorySelect = <T extends FieldValues>({
    name,
    label,
    options,
    placeholder,
    unstableClassName,
    ...props
}: Props<T>) => {
    const { control, formState: { errors } } = useFormContext<T>();
    const fieldError = get(errors, name) as FieldError | undefined;

    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => (
                <div className="flex flex-col gap-1.5">
                    <label className="text-base font-medium">{label}</label>
                    <select
                        {...props}
                        name={field.name}
                        ref={field.ref}
                        value={typeof field.value === 'string' ? field.value : ''}
                        onChange={(event) => field.onChange(event.target.value)}
                        onBlur={field.onBlur}
                        className={cn(
                            inputVariants({ variant: fieldError ? 'error' : 'default' }),
                            unstableClassName,
                        )}
                    >
                        {placeholder && <option value="">{placeholder}</option>}
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                    </select>
                    {fieldError && <Error error={fieldError}></Error>}
                </div>
            )}
        />
    );
};