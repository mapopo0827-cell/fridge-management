'use server';

import { serverApi } from '@/shared/api/fetch/server-api';
import { runServerAction } from '@/shared/actions/run-server-action';
import { foodCache } from '@/shared/cache/food';
import type {
    FoodResponse,
    FoodStoreRequest,
    FoodUpdateRequest,
} from '@/__generated__/model';

/** 食材作成 */
export async function createFoodAction(
    payload: FoodStoreRequest,
) {
    return runServerAction<FoodResponse>(
        () =>
            serverApi('/foods', {
                method: 'POST',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                foodCache.list,
            ],
        },
    );
}

/** 食材更新 */
export async function updateFoodAction(
    id: string,
    payload: FoodUpdateRequest,
) {
    return runServerAction<FoodResponse>(
        () =>
            serverApi(`/foods/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                foodCache.list,
                foodCache.detail(id),
            ],
        },
    );
}

/** 食材削除 */
export async function deleteFoodAction(
    id: string,
) {
    return runServerAction<void>(
        () =>
            serverApi(`/foods/${encodeURIComponent(id)}`, {
                method: 'DELETE',
                cache: 'no-store',
            }),
        {
            revalidate: [
                foodCache.list,
                foodCache.detail(id),
            ],
        },
    );
}