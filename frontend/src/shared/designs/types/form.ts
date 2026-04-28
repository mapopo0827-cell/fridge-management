import type { FieldPath, FieldValues, UseFormProps, UseFormReturn } from "react-hook-form";
import type { WithUnstableClassName } from "./dom";

export type WithFormSubmit<T extends FieldValues> = {
    onSubmit?: (data: T) => Promise<void> | void;
};

export type WithFormMethods<T extends FieldValues> = {
    methods?: UseFormReturn<T>;
    formOptions?: UseFormProps<T>;
};

/**
 * RHF 連携フォーム入力コンポーネント共通の Props。
 */
export type FormFieldProps<T extends FieldValues> = {
    name: FieldPath<T>;
    label: string;
} & WithUnstableClassName;
