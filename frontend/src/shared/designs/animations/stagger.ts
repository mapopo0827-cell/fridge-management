import type { Variants } from 'framer-motion';

export const tableStagger: Variants = {
    initial: {},
    animate: {
        transition:
        {
            staggerChildren: 0.04,
        },
    },
} as const;

export const stagger: Variants = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: 0.08,
        },
    },
};
