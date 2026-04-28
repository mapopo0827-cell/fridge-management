import { apiClient } from './client';
import type { ApiSuccessResponse, ImageUploadResponse, AnalysisResult } from '@/shared/types';

export async function uploadImage(imageUri: string): Promise<ImageUploadResponse> {
    const formData = new FormData();
    formData.append('image', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'photo.jpg',
    } as unknown as Blob);

    const res = await apiClient.post<ApiSuccessResponse<ImageUploadResponse>>(
        '/ingredients/image',
        formData,
        {
            headers: { 'Content-Type': 'multipart/form-data' },
        },
    );
    return res.data.data;
}

export async function getAnalysisResult(jobId: string): Promise<AnalysisResult> {
    const res = await apiClient.get<ApiSuccessResponse<AnalysisResult>>(
        `/ingredients/image/${encodeURIComponent(jobId)}`,
    );
    return res.data.data;
}
