'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { validationSchemas } from '@/__generated__/zod.validation';
import { CategorySelect, Form, Input, SubmitButton, FormModal } from '@/shared/components';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';

export interface InventoryEditFormValues {
    containerId: string;
    quantity: number;
    expiredAt: string;
}

const editSchema = validationSchemas.InventoryUpdateRequest.extend({
    quantity: z.coerce.number().int().min(0, '数量は0以上で入力してください'),
    expiredAt: z.string().optional(),
});

interface Props {
    open: boolean;
    target: InventoryListItem;
    containerOptions: CategorySelectOption[];
    onClose: () => void;
    onSubmit: (id: string, data: InventoryEditFormValues) => void;
}

export const InventoryEditModal = ({ open, target, containerOptions, onClose, onSubmit }: Props) => {
    const handleSubmit = (data: InventoryEditFormValues) => {
        onSubmit(target.id, data);
        onClose();
        return Promise.resolve();
    };

    return (
        <FormModal
            isOpen={open}
            onClose={onClose}
            title="在庫を編集"
        >
            <Form<InventoryEditFormValues>
                key={target.id}
                formOptions={{
                    resolver: zodResolver(editSchema),
                    defaultValues: {
                        containerId: target.containerId,
                        quantity: target.quantityRaw,
                        expiredAt: target.expiredAt ?? '',
                    },
                }}
                onSubmit={handleSubmit}
                unstableClassName="space-y-5"
            >
                <CategorySelect
                    label="保管場所"
                    name="containerId"
                    options={containerOptions}
                    placeholder="保管場所を選択"
                />
                <Input
                    label="数量"
                    name="quantity"
                    type="number"
                    placeholder="0"
                />
                <Input
                    label="消費期限"
                    name="expiredAt"
                    type="date"
                />
                <div className="flex justify-end gap-3 pt-2">
                    <SubmitButton
                        variant="solid"
                        intent="primary"
                        loadingText="保存中…"
                    >
                        更新
                    </SubmitButton>
                </div>
            </Form>
        </FormModal>
    );
};
