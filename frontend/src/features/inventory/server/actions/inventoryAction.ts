'use server';

import { serverApi } from '@/shared/api/fetch/server-api';
import { runServerAction } from '@/shared/actions/run-server-action';
import { AppRoutePath } from '@/config/routes';
import type {
    InventoryResponse,
    InventoryStoreRequest,
    InventoryConsumeRequest,
    InventoryMoveRequest,
    InventoryUpdateRequest,
} from '@/__generated__/model';

/** 在庫登録 */
export async function createInventoryAction(
    payload: InventoryStoreRequest,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverApi('/inventories', {
                method: 'POST',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
                AppRoutePath.Dashboard,
            ],
        },
    );
}

/** 在庫更新 */
export async function updateInventoryAction(
    id: string,
    payload: InventoryUpdateRequest,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverApi(`/inventories/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
                AppRoutePath.Dashboard,
            ],
        },
    );
}

/** 在庫消費 */
export async function consumeInventoryAction(
    id: string,
    payload: InventoryConsumeRequest,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverApi(`/inventories/${encodeURIComponent(id)}/consume`, {
                method: 'POST',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
                AppRoutePath.Dashboard,
            ],
        },
    );
}

/** 在庫移動 */
export async function moveInventoryAction(
    id: string,
    payload: InventoryMoveRequest,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverApi(`/inventories/${encodeURIComponent(id)}/move`, {
                method: 'POST',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
                AppRoutePath.Dashboard,
            ],
        },
    );
}

/** 在庫期限切れ */
export async function expireInventoryAction(id: string) {
    return runServerAction<InventoryResponse>(
        () =>
            serverApi(`/inventories/${encodeURIComponent(id)}/expire`, {
                method: 'POST',
                cache: 'no-store',
            }),
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
                AppRoutePath.Dashboard,
            ],
        },
    );
}

/** 在庫廃棄 */
export async function discardInventoryAction(id: string) {
    return runServerAction<InventoryResponse>(
        () =>
            serverApi(`/inventories/${encodeURIComponent(id)}/discard`, {
                method: 'POST',
                cache: 'no-store',
            }),
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
                AppRoutePath.Dashboard,
            ],
        },
    );
}
