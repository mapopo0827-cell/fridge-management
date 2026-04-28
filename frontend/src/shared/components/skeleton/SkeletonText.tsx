import { cn } from '@/shared/utils/style';
import { Skeleton } from '@/shared/components/skeleton/Skeleton';

interface Props {
    lines?: number;
    className?: string;
    lineClassName?: string;
}

const widthPattern = ['w-full', 'w-11/12', 'w-9/12', 'w-10/12'];

export const SkeletonText = ({ lines = 3, className, lineClassName }: Props) => {
    return (
        <div className={cn('space-y-2', className)}>
            {Array.from({ length: lines }).map((_, index) => (
                <Skeleton
                    key={`skeleton-text-line-${index + 1}`}
                    className={cn(
                        'h-4 rounded-md',
                        widthPattern[index % widthPattern.length],
                        lineClassName,
                    )}
                />
            ))}
        </div>
    );
};
