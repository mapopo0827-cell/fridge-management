import type { ExpiryStatus } from '@/shared/presentation/inventory/expiryStatus';

export interface InventoryListItem {
    id: string;
    foodName: string;
    foodCategory: string;
    containerName: string;
    containerTypeLabel: string;
    containerTypeColor: string;
    quantity: string;
    expiredAt: string | null;
    daysUntilExpiry: number | null;
    expiryStatus: ExpiryStatus;
    lotNo: string | null;
}
