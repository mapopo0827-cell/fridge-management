import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';

export interface InventoryPageView {
    inventories: InventoryListItem[];
    totalCount: number;
    expiringCount: number;
    expiredCount: number;
}
