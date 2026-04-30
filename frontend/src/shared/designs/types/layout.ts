import type React from "react";

/**
 * 子要素を受け取る共通Props
 * コンポーネント合成（composition）の基本単位
 */
export type WithChildren = {
    children?: React.ReactNode;
};

/**
 * DOM要素を差し替えるためのフラグ
 * Radix UI系で採用される "asChild" パターン用
 */
export type WithAsChild = {
    asChild?: boolean;
};
