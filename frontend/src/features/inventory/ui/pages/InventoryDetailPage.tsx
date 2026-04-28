import { Suspense } from 'react';
import { SkeletonCard } from '@/shared/components';
import { InventoryDetailContainer } from '@/features/inventory/ui/containers/InventoryDetailContainer';

interface Props {
    inventoryId: string;
}

export const InventoryDetailPage = ({ inventoryId }: Props) => {
    return (
        <Suspense fallback={<SkeletonCard cards={1} className="grid-cols-1" cardClassName="h-80" />}>
            <InventoryDetailContainer inventoryId={inventoryId} />
        </Suspense>
    );
};
