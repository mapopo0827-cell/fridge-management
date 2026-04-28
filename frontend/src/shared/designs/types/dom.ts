import type React from "react";

export type StrictHTMLProps<T extends HTMLElement> = Omit<
    React.HTMLAttributes<T>,
    "className"
>;

export type StrictButtonProps = Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className"
>;

export type StrictInputProps = Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "className"
>;

export type StrictSelectProps = Omit<
    React.SelectHTMLAttributes<HTMLSelectElement>,
    "className"
>;

export type StrictTextareaProps = Omit<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    "className"
>;

export type StrictLabelProps = Omit<
    React.LabelHTMLAttributes<HTMLLabelElement>,
    "className"
>;

/**
 * Design System 制約を破るための escape hatch。
 */
export type WithUnstableClassName = {
    unstableClassName?: string;
};
