import type { ExpiryStatus } from '@/shared/presentation/inventory/expiryStatus';

export interface InventoryListItem {
    id: string;
    foodName: string;
    foodCategory: string;
    containerId: string;
    containerName: string;
    containerTypeLabel: string;
    containerTypeColor: string;
    quantity: string;
    quantityRaw: number;
    expiredAt: string;
    expiredAtRaw: string | null;
    daysUntilExpiry: number | null;
    expiryStatus: ExpiryStatus;
}
