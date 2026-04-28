import { cn } from '@/shared/utils/style';
import { Skeleton } from '@/shared/components/skeleton/Skeleton';

interface Props {
    cards?: number;
    className?: string;
    cardClassName?: string;
}

export const SkeletonCard = ({ cards = 3, className, cardClassName }: Props) => {
    return (
        <div className={cn('grid grid-cols-1 gap-6 md:grid-cols-3', className)}>
            {Array.from({ length: cards }).map((_, index) => (
                <div
                    key={`skeleton-card-${index + 1}`}
                    className={cn(
                        'h-36 rounded-xl border border-gray-200/60 bg-white p-7 shadow-sm dark:border-gray-700/70 dark:bg-gray-900',
                        cardClassName,
                    )}
                >
                    <div className="mb-5 flex items-center justify-between">
                        <Skeleton className="h-4 w-20 rounded-md" />
                        <Skeleton className="h-9 w-9 rounded-lg" />
                    </div>
                    <Skeleton className="h-10 w-24 rounded-md" />
                </div>
            ))}
        </div>
    );
};
