import { apiClient } from './client';
import type { ApiSuccessResponse, Container, ContainerStoreRequest } from '@/shared/types';

export async function getContainers(): Promise<Container[]> {
    const res = await apiClient.get<ApiSuccessResponse<Container[]>>('/containers');
    return res.data.data;
}

export async function storeContainer(data: ContainerStoreRequest): Promise<Container> {
    const res = await apiClient.post<ApiSuccessResponse<Container>>('/containers', data);
    return res.data.data;
}

export async function updateContainer(
    id: string,
    data: Partial<ContainerStoreRequest>,
): Promise<Container> {
    const res = await apiClient.patch<ApiSuccessResponse<Container>>(
        `/containers/${encodeURIComponent(id)}`,
        data,
    );
    return res.data.data;
}

export async function deleteContainer(id: string): Promise<void> {
    await apiClient.delete(`/containers/${encodeURIComponent(id)}`);
}
