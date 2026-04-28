export interface InventoryDetailCardView {
    id: string;
    foodName: string;
    foodCategory: string;
    containerName: string;
    containerTypeLabel: string;
    containerTypeColor: string;
    quantity: string;
    rawQuantity: number;
    expiredAt: string | null;
    lotNo: string | null;
    createdAt: string;
    updatedAt: string;
}
