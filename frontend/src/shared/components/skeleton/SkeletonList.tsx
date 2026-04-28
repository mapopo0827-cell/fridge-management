import { cn } from '@/shared/utils/style';
import { Skeleton } from '@/shared/components/skeleton/Skeleton';

interface Props {
    items?: number;
    className?: string;
    itemClassName?: string;
}

export const SkeletonList = ({ items = 5, className, itemClassName }: Props) => {
    return (
        <div className={cn('space-y-3', className)}>
            {Array.from({ length: items }).map((_, index) => (
                <div
                    key={`skeleton-list-${index + 1}`}
                    className={cn(
                        'flex h-14 items-center gap-3 rounded-lg border border-gray-200/60 bg-white px-4 dark:border-gray-700/70 dark:bg-gray-900',
                        itemClassName,
                    )}
                >
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="min-w-0 flex-1 space-y-2">
                        <Skeleton className="h-3.5 w-6/12 rounded-md" />
                        <Skeleton className="h-3 w-4/12 rounded-md" />
                    </div>
                </div>
            ))}
        </div>
    );
};
