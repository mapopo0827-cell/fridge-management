import { cva } from "class-variance-authority";

export const typographyVariants = cva("text-gray-900", {
    variants: {
        variant: {
            h1: "text-5xl font-bold tracking-tight",
            h2: "text-4xl font-semibold tracking-tight",
            h3: "text-[28px] font-semibold leading-tight",
            body: "text-base leading-relaxed",
            paragraph: "text-base leading-7",
            caption: "text-[15px] text-gray-500 leading-normal",
            label: "text-base font-medium leading-normal",
            small: "text-[15px] leading-6",
        },
        intent: {
            default: "text-gray-900",
            muted: "text-gray-500",
            primary: "text-blue-600",
            success: "text-green-600",
            warning: "text-amber-600",
            danger: "text-red-600",
            white: "text-white",
        },
        align: {
            start: "text-left",
            center: "text-center",
            end: "text-right",
        },
    },
    defaultVariants: {
        variant: "paragraph",
        intent: "default",
        align: "start",
    },
});
