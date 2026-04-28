'use server';

import { serverFetch } from '@/shared/api/fetch/server-fetch';
import { runServerAction } from '@/shared/actions/run-server-action';
import { AppRoutePath } from '@/config/routes';
import type {
    ContainerResponse,
    ContainerStoreBodyBody,
    ContainerUpdateBodyBody,
} from '@/__generated__/model';

/** 保管場所作成 */
export async function createContainerAction(
    payload: ContainerStoreBodyBody,
) {
    return runServerAction<ContainerResponse>(
        () =>
            serverFetch('/containers', {
                method: 'POST',
                body: JSON.stringify(payload),
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Containers],
        },
    );
}

/** 保管場所更新 */
export async function updateContainerAction(
    id: string,
    payload: ContainerUpdateBodyBody,
) {
    return runServerAction<ContainerResponse>(
        () =>
            serverFetch(`/containers/${encodeURIComponent(id)}`, {
                method: 'PATCH',
                body: JSON.stringify(payload),
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Containers],
        },
    );
}

/** 保管場所削除 */
export async function deleteContainerAction(
    id: string,
) {
    return runServerAction<void>(
        () =>
            serverFetch(`/containers/${encodeURIComponent(id)}`, {
                method: 'DELETE',
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Containers],
        },
    );
}
