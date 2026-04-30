'use server';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
import { runServerAction } from '@/shared/actions/run-server-action';
import { AppRoutePath } from '@/config/routes';
import type {
    InventoryResponse,
    InventoryStoreBodyBody,
    InventoryConsumeBodyBody,
    InventoryMoveBodyBody,
    InventoryUpdateBodyBody,
} from '@/__generated__/model';

/** 在庫登録 */
export async function createInventoryAction(
    payload: InventoryStoreBodyBody,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverFetch('/inventories', {
                method: 'POST',
                body: JSON.stringify(payload),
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
    payload: InventoryUpdateBodyBody,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverFetch(`/inventories/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                body: JSON.stringify(payload),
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
    payload: InventoryConsumeBodyBody,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverFetch(`/inventories/${encodeURIComponent(id)}/consume`, {
                method: 'POST',
                body: JSON.stringify(payload),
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
    payload: InventoryMoveBodyBody,
) {
    return runServerAction<InventoryResponse>(
        () =>
            serverFetch(`/inventories/${encodeURIComponent(id)}/move`, {
                method: 'POST',
                body: JSON.stringify(payload),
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
            serverFetch(`/inventories/${encodeURIComponent(id)}/expire`, {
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
            serverFetch(`/inventories/${encodeURIComponent(id)}/discard`, {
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
