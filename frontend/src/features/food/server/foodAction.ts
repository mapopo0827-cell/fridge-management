'use server';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
import { runServerAction } from '@/shared/actions/run-server-action';
import { AppRoutePath } from '@/config/routes';
import type {
    FoodResponse,
    FoodStoreBodyBody,
    FoodUpdateBodyBody,
} from '@/__generated__/model';

/** 食材作成 */
export async function createFoodAction(
    payload: FoodStoreBodyBody,
) {
    return runServerAction<FoodResponse>(
        () =>
            serverFetch('/foods', {
                method: 'POST',
                body: JSON.stringify(payload),
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Foods],
        },
    );
}

/** 食材更新 */
export async function updateFoodAction(
    id: string,
    payload: FoodUpdateBodyBody,
) {
    return runServerAction<FoodResponse>(
        () =>
            serverFetch(`/foods/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                body: JSON.stringify(payload),
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Foods],
        },
    );
}

/** 食材削除 */
export async function deleteFoodAction(
    id: string,
) {
    return runServerAction<void>(
        () =>
            serverFetch(`/foods/${encodeURIComponent(id)}`, {
                method: 'DELETE',
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Foods],
        },
    );
}