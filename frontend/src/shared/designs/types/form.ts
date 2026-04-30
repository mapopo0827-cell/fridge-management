import type { FieldPath, FieldValues, UseFormProps, UseFormReturn } from "react-hook-form";
import type { WithUnstableClassName } from "./dom";

/**
 * フォーム送信ハンドリングの拡張プロパティ
 * 外部からsubmitロジックを注入可能にする
 */
export type WithFormSubmit<T extends FieldValues> = {
    onSubmit?: (data: T) => Promise<void> | void;
};

/**
 * RHF（react-hook-form）連携用の制御プロパティ
 * 外部管理 or 内部生成どちらも対応
 */
export type WithFormMethods<T extends FieldValues> = {
    methods?: UseFormReturn<T>;
    formOptions?: UseFormProps<T>;
};

/**
 * RHF連携フォームフィールド共通Props
 * 全入力コンポーネントの基盤インターフェース
 */
export type FormFieldProps<T extends FieldValues> = {
    name: FieldPath<T>;
    label: string;
} & WithUnstableClassName;
