'use server';

import { serverApi } from '@/shared/api/fetch/server-api';
import { runServerAction } from '@/shared/actions/run-server-action';
import { containerCache } from '@/shared/cache/container';

import type {
    ContainerResponse,
    ContainerStoreRequest,
    ContainerUpdateRequest,
} from '@/__generated__/model';

/** 保管場所作成 */
export async function createContainerAction(
    payload: ContainerStoreRequest,
) {
    return runServerAction<ContainerResponse>(
        () =>
            serverApi('/containers', {
                method: 'POST',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                containerCache.list,
            ],
        },
    );
}

/** 保管場所更新 */
export async function updateContainerAction(
    id: string,
    payload: ContainerUpdateRequest,
) {
    return runServerAction<ContainerResponse>(
        () =>
            serverApi(`/containers/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                body: payload,
                cache: 'no-store',
            }),
        {
            revalidate: [
                containerCache.list,
                containerCache.detail(id),
            ],
        },
    );
}

/** 保管場所削除 */
export async function deleteContainerAction(
    id: string,
) {
    return runServerAction<void>(
        () =>
            serverApi(`/containers/${encodeURIComponent(id)}`, {
                method: 'DELETE',
                cache: 'no-store',
            }),
        {
            revalidate: [
                containerCache.list,
                containerCache.detail(id),
            ],
        },
    );
}
