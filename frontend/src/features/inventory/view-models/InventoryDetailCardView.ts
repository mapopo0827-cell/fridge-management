export interface InventoryDetailCardView {
    id: string;
    foodName: string;
    foodCategory: string;
    containerName: string;
    containerTypeLabel: string;
    containerTypeColor: string;
    quantity: number;
    expiredAt: string;
    expiredAtRaw: string | null;
    createdAt: string;
    updatedAt: string;
}
