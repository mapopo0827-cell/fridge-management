'use client';

import type { PageInfo } from '@/__generated__/model';
import { useInventoryModal } from '@/features/inventory/hooks/useInventoryModal';
import { useInventoryTable } from '@/features/inventory/hooks/useInventoryTable';
import type { InventoryPageView } from '@/features/inventory/view-models/InventoryPageView';

interface UseInventoryPageParams extends InventoryPageView {
    pageInfo: PageInfo;
}

export const useInventoryPage = ({ inventories, pageInfo }: UseInventoryPageParams) => {
    const modal = useInventoryModal();
    const table = useInventoryTable({ inventories, pageInfo });

    return {
        modal,
        table,
    };
};