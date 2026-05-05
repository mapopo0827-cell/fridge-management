'use client';

import { get, useFormContext, type FieldError, type FieldValues } from 'react-hook-form';
import { cn } from '@/shared/utils/style';
import { Error } from '@/shared/components';
import { inputVariants } from '@/shared/designs/variants/input';
import type { StrictInputProps } from '@/shared/designs/types';
import type { FormFieldProps } from '@/shared/designs/types';

type Props<T extends FieldValues> = StrictInputProps & FormFieldProps<T>;

export const InputNumber = <T extends FieldValues>({
  name,
  label,
  unstableClassName,
  ...props
}: Props<T>) => {
  const {
    register,
    formState: { errors },
  } = useFormContext<T>();

  const fieldError = get(errors, name) as FieldError | undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-base font-medium">{label}</label>
      <input
        type="number"
        {...register(name, {
          setValueAs: (v) => {
            const num = Number(v);
            return isNaN(num) ? 0 : num;
          },
        })}
        {...props}
        className={cn(
          inputVariants({ variant: fieldError ? 'error' : 'default' }),
          unstableClassName
        )}
      />
      {fieldError && <Error error={fieldError} />}
    </div>
  );
};