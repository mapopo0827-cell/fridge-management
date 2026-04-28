'use client';

import { cn } from '@/shared/utils/style';

interface Props {
    className?: string;
    animate?: boolean;
    rounded?: boolean;
}

export const Skeleton = ({
    className,
    animate = true,
    rounded = true,
}: Props) => {
    return (
        <div
            aria-hidden="true"
            className={cn(
                'bg-gray-200/80 dark:bg-gray-700/50',
                animate && 'animate-pulse',
                rounded && 'rounded-md',
                className,
            )}
        />
    );
};
