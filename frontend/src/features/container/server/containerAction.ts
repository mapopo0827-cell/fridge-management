'use server';

import { serverApi } from '@/shared/api/runtime/server-api';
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
            serverApi('/containers', {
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
            serverApi(`/containers/${encodeURIComponent(id)}`, {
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
            serverApi(`/containers/${encodeURIComponent(id)}`, {
                method: 'DELETE',
                cache: 'no-store',
            }),
        {
            revalidate: [AppRoutePath.Containers],
        },
    );
}
