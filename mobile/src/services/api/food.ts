import { apiClient } from './client';
import type {
    ApiSuccessResponse,
    Food,
    FoodStoreRequest,
    FoodUpdateRequest,
} from '@/shared/types';

export async function getFoods(): Promise<Food[]> {
    const res = await apiClient.get<ApiSuccessResponse<Food[]>>('/foods');
    return res.data.data;
}

export async function storeFood(data: FoodStoreRequest): Promise<Food> {
    const res = await apiClient.post<ApiSuccessResponse<Food>>('/foods', data);
    return res.data.data;
}

export async function updateFood(id: string, data: FoodUpdateRequest): Promise<Food> {
    const res = await apiClient.patch<ApiSuccessResponse<Food>>(`/foods/${encodeURIComponent(id)}`, data);
    return res.data.data;
}

export async function deleteFood(id: string): Promise<void> {
    await apiClient.delete(`/foods/${encodeURIComponent(id)}`);
}
