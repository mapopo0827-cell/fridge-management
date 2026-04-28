'use server';

import type {
    InventoryStoreBodyBody,
    InventoryResponse,
} from '@/__generated__/model';
import { validationSchemas } from '@/__generated__/zod.validation';
import { AppRoutePath } from '@/config/routes';
import { runServerAction } from '@/shared/actions/run-server-action';
import { serverFetch } from '@/shared/api/fetch/server-fetch';
import { validationError } from '@/shared/api/error';

export async function addInventoryAction(foodId: string) {
    return runServerAction<InventoryResponse>(
        async () => {
            const payload: InventoryStoreBodyBody = { foodId };

            const parsedPayload = validationSchemas.InventoryStoreRequest.safeParse(payload);
            if (!parsedPayload.success) {
                return validationError(parsedPayload.error.issues[0]?.message ?? '食材IDが不正です', 'foodId');
            }

            return serverFetch<InventoryResponse>('/inventories', {
                method: 'POST',
                body: JSON.stringify(parsedPayload.data),
                cache: 'no-store',
            });
        },
        {
            revalidate: [
                { path: AppRoutePath.Inventories, type: 'layout' },
            ],
        },
    );
}