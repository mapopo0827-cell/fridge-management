import { cva } from 'class-variance-authority';

export const statsCardVariants = cva(
    'rounded-xl border p-7 shadow-sm',
    {
        variants: {
            intent: {
                default: 'bg-white border-gray-200/60',
                warning: 'bg-amber-50/50 border-amber-200/60',
                danger: 'bg-rose-50/50 border-rose-200/60',
            },
        },
        defaultVariants: {
            intent: 'default',
        },
    }
);

export const statsCardIconVariants = cva(
    'rounded-lg p-3',
    {
        variants: {
            intent: {
                default: 'bg-gray-100 text-gray-500',
                warning: 'bg-amber-100 text-amber-600',
                danger: 'bg-rose-100 text-rose-600',
            },
        },
        defaultVariants: {
            intent: 'default',
        },
    }
);

export const statsCardValueVariants = cva(
    'font-bold tabular-nums leading-none',
    {
        variants: {
            intent: {
                default: 'text-gray-900',
                warning: 'text-amber-700',
                danger: 'text-rose-700',
            },
        },
        defaultVariants: {
            intent: 'default',
        },
    }
);