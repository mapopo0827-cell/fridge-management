'use server';

import { AppRoutePath } from '@/config/routes';
import { runServerAction } from '@/shared/actions/run-server-action';
import { serverApi } from '@/shared/api/runtime/server-api';
import { serverMultipartApi } from '@/shared/api/runtime/server-api';
import type {
    AnalysisCandidateItem as GeneratedAnalysisCandidateItem,
    AnalysisResultResponse,
    ListCategories200,
    ImageUploadResponse,
    ListContainers200,
    ListFoods200,
    ListInventories200,
} from '@/__generated__/model';

export type AnalysisCandidateItem = GeneratedAnalysisCandidateItem;

export interface ImageAnalysisRegisterMasterData {
    foods: ListFoods200['items'];
    categories: ListCategories200['items'];
    containers: ListContainers200['items'];
    defaultUnitId: string | null;
}

/** 画像アップロード */
export async function uploadImageAction(
    formData: FormData,
) {
    return runServerAction<ImageUploadResponse>(
        () =>
            serverMultipartApi('/image-analyze', formData),
        {
            revalidate: [AppRoutePath.Inventories],
        },
    );
}

/** 解析結果取得 */
export async function fetchAnalysisResultAction(
    id: string,
) {
    return runServerAction<AnalysisResultResponse>(
        () =>
            serverApi(`/image-analyze/${encodeURIComponent(id)}`, {
                cache: 'no-store',
            }),
    );
}

/** 在庫登録用マスタ取得 */
export async function loadImageAnalysisRegisterMasterAction() {
    return runServerAction<ImageAnalysisRegisterMasterData>(
        async () => {
            const [foodsRes, categoriesRes, containersRes, inventoriesRes] = await Promise.all([
                serverApi<ListFoods200>('/foods?page=1&perPage=100', {
                    cache: 'no-store',
                }),
                serverApi<ListCategories200>('/categories?page=1&perPage=100', {
                    cache: 'no-store',
                }),
                serverApi<ListContainers200>('/containers?page=1&perPage=100', {
                    cache: 'no-store',
                }),
                serverApi<ListInventories200>('/inventories?page=1&perPage=1', {
                    cache: 'no-store',
                }),
            ]);

            if (!foodsRes.ok) {
                return foodsRes;
            }

            if (!containersRes.ok) {
                return containersRes;
            }

            if (!categoriesRes.ok) {
                return categoriesRes;
            }

            if (!inventoriesRes.ok) {
                return inventoriesRes;
            }

            return {
                ok: true,
                data: {
                    foods: foodsRes.data.items,
                    categories: categoriesRes.data.items,
                    containers: containersRes.data.items,
                    defaultUnitId: inventoriesRes.data.items[0]?.unitId ?? null,
                },
            };
        },
    );
}
