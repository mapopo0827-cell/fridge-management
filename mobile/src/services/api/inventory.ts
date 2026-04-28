import { apiClient } from './client';
import type {
    ApiSuccessResponse,
    Inventory,
    InventoryStoreRequest,
} from '@/shared/types';

export async function getInventories(params?: {
    containerId?: string;
    foodId?: string;
    expiredBefore?: string;
}): Promise<Inventory[]> {
    const res = await apiClient.get<ApiSuccessResponse<Inventory[]>>('/inventories', { params });
    return res.data.data;
}

export async function getInventory(id: string): Promise<Inventory> {
    const res = await apiClient.get<ApiSuccessResponse<Inventory>>(
        `/inventories/${encodeURIComponent(id)}`,
    );
    return res.data.data;
}

export async function storeInventory(data: InventoryStoreRequest): Promise<Inventory> {
    const res = await apiClient.post<ApiSuccessResponse<Inventory>>('/inventories', data);
    return res.data.data;
}

export async function deleteInventory(id: string): Promise<void> {
    await apiClient.delete(`/inventories/${encodeURIComponent(id)}`);
}

export async function consumeInventory(id: string, quantity: number): Promise<Inventory> {
    const res = await apiClient.post<ApiSuccessResponse<Inventory>>(
        `/inventories/${encodeURIComponent(id)}/consume`,
        { quantity },
    );
    return res.data.data;
}

export async function moveInventory(id: string, containerId: string): Promise<Inventory> {
    const res = await apiClient.post<ApiSuccessResponse<Inventory>>(
        `/inventories/${encodeURIComponent(id)}/move`,
        { containerId },
    );
    return res.data.data;
}

export async function expireInventory(id: string): Promise<Inventory> {
    const res = await apiClient.post<ApiSuccessResponse<Inventory>>(
        `/inventories/${encodeURIComponent(id)}/expire`,
    );
    return res.data.data;
}

export async function discardInventory(id: string): Promise<Inventory> {
    const res = await apiClient.post<ApiSuccessResponse<Inventory>>(
        `/inventories/${encodeURIComponent(id)}/discard`,
    );
    return res.data.data;
}
