import { cn } from '@/shared/utils/style';
import { Skeleton } from '@/shared/components/skeleton/Skeleton';

interface Props {
    rows?: number;
    className?: string;
}

export const SkeletonTable = ({ rows = 6, className }: Props) => {
    return (
        <div className={cn('space-y-4', className)}>
            <div className="flex items-center justify-between gap-4">
                <Skeleton className="h-5 w-24 rounded-md" />
                <Skeleton className="h-10 w-72 rounded-lg" />
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200/60 bg-white shadow-sm dark:border-gray-700/70 dark:bg-gray-900">
                <div className="grid grid-cols-[2px_1.4fr_1fr_0.6fr_1fr_0.8fr_1.1fr] gap-0 border-b border-gray-100 bg-gray-50/80 py-4 dark:border-gray-800 dark:bg-gray-800/70">
                    <div />
                    <Skeleton className="mx-7 h-4 rounded-md" />
                    <Skeleton className="mx-7 h-4 rounded-md" />
                    <Skeleton className="mx-7 h-4 rounded-md" />
                    <Skeleton className="mx-7 h-4 rounded-md" />
                    <Skeleton className="mx-7 h-4 rounded-md" />
                    <Skeleton className="mx-7 h-4 rounded-md" />
                </div>

                <div>
                    {Array.from({ length: rows }).map((_, index) => (
                        <div
                            key={`skeleton-table-row-${index + 1}`}
                            className="grid h-20 grid-cols-[2px_1.4fr_1fr_0.6fr_1fr_0.8fr_1.1fr] items-center border-b border-gray-100 last:border-b-0 dark:border-gray-800"
                        >
                            <Skeleton className="h-full w-0.5 rounded-none" />
                            <div className="mx-7 space-y-2">
                                <Skeleton className="h-4 w-7/12 rounded-md" />
                                <Skeleton className="h-3 w-5/12 rounded-md" />
                            </div>
                            <Skeleton className="mx-7 h-7 w-8/12 rounded-md" />
                            <Skeleton className="mx-7 h-4 w-6/12 rounded-md" />
                            <Skeleton className="mx-7 h-4 w-7/12 rounded-md" />
                            <Skeleton className="mx-7 h-7 w-7/12 rounded-md" />
                            <div className="mx-7 flex justify-end gap-2">
                                <Skeleton className="h-8 w-14 rounded-md" />
                                <Skeleton className="h-8 w-16 rounded-md" />
                                <Skeleton className="h-8 w-14 rounded-md" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end gap-2">
                <Skeleton className="h-9 w-9 rounded-md" />
                <Skeleton className="h-9 w-20 rounded-md" />
                <Skeleton className="h-9 w-9 rounded-md" />
            </div>
        </div>
    );
};
