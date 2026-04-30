import type React from "react";

/**
 * React標準HTMLPropsからclassNameを排除した厳格版
 * Design Systemによるスタイリング統制を目的とする
 */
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
 * Design Systemの制約を一時的に回避するためのescape hatch
 */
export type WithUnstableClassName = {
    unstableClassName?: string;
};
