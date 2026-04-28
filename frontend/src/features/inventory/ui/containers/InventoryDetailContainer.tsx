import 'server-only';

import { notFound } from 'next/navigation';
import { loadInventoryDetail } from '@/features/inventory/server/loaders/detail-loader';
import { InventoryDetailView } from '@/features/inventory/ui/views/InventoryDetailView';

interface Props {
    inventoryId: string;
}

export const InventoryDetailContainer = async ({ inventoryId }: Props) => {
    const inventory = await loadInventoryDetail(inventoryId);

    if (!inventory) {
        notFound();
    }

    return <InventoryDetailView inventory={inventory} />;
};