import { cva } from "class-variance-authority";

export const buttonVariants = cva(
    [
        "inline-flex items-center justify-center gap-2",
        "whitespace-nowrap rounded-lg text-sm font-semibold transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]",
    ],
    {
        variants: {
            variant: {
                solid: "shadow-sm active:shadow-inner",
                outline: "border-2 bg-transparent hover:bg-black/5",
                ghost: "bg-transparent hover:bg-black/5",
            },
            intent: {
                primary: "",
                edit: "bg-green-600 text-white hover:bg-green-700 border-transparent",
                delete: "bg-gray-100 text-black hover:bg-gray-200 border-transparent",
                secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 border-transparent",
                success: "bg-green-600 text-white hover:bg-green-700 border-transparent",
                danger: "bg-red-600 text-white hover:bg-red-700 border-transparent",
                warning: "bg-amber-100 text-amber-600 hover:bg-amber-200 border-transparent",
            },
            size: {
                sm: "h-10 px-4 text-sm",
                md: "h-11 px-5",
                lg: "h-[52px] px-10 text-lg",
                icon: "h-11 w-11 p-0",
            },
            fullWidth: {
                true: "w-full",
            },
        },
        compoundVariants: [
            {
                variant: "solid",
                intent: "primary",
                className: "bg-gray-900 text-white hover:bg-black",
            },
            {
                variant: "outline",
                intent: "primary",
                className:
                    "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white",
            },
            {
                variant: "ghost",
                intent: "primary",
                className: "text-gray-900 hover:bg-gray-100",
            },
        ],
        defaultVariants: {
            variant: "solid",
            intent: "primary",
            size: "md",
        },
    },
);
