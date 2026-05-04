'use server';

import type {
    InventoryStoreBodyBody,
    InventoryResponse,
} from '@/__generated__/model';
import { validationSchemas } from '@/__generated__/zod.validation';
import { AppRoutePath } from '@/config/routes';
import { runServerAction } from '@/shared/actions/run-server-action';
import { serverApi } from '@/shared/api/fetch/server-api';
import { validationError } from '@/shared/api/contract';

export async function addInventoryAction(foodId: string) {
    return runServerAction<InventoryResponse>(
        async () => {
            const payload: InventoryStoreBodyBody = { foodId };

            // TODO: なんか実装方法違くない？
            const parsedPayload = validationSchemas.InventoryStoreRequest.safeParse(payload);
            if (!parsedPayload.success) {
                return validationError(parsedPayload.error.issues[0]?.message ?? '食材IDが不正です', 'foodId');
            }

            return serverApi<InventoryResponse>('/inventories', {
                method: 'POST',
                body: parsedPayload.data,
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