'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import type { FoodStoreBodyBody } from '@/__generated__/model';
import { validationSchemas } from '@/__generated__/zod.validation';
import { CategorySelect, Form, Input, SubmitButton, FormModal } from '@/shared/components';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';

export interface FoodFormValues {
    name: string;
    categoryId: string;
}

interface Props {
    open: boolean;
    defaultValues?: FoodFormValues;
    categoryOptions: CategorySelectOption[];
    onClose: () => void;
    onSubmit: (data: FoodStoreBodyBody) => Promise<void>;
}

export const FoodFormModal = ({ open, defaultValues, categoryOptions, onClose, onSubmit }: Props) => {
    const isEdit = !!defaultValues;

    return (
        <FormModal
            isOpen={open}
            onClose={onClose}
            title={isEdit ? '食材を編集' : '食材を追加'}
        >
            <Form<FoodStoreBodyBody>
                key={defaultValues?.name ?? '__new__'}
                formOptions={{
                    resolver: zodResolver(validationSchemas.FoodStoreRequest),
                    defaultValues: isEdit
                        ? { name: defaultValues.name, categoryId: defaultValues.categoryId }
                        : { name: '', categoryId: '' },
                }}
                onSubmit={onSubmit}
                unstableClassName="space-y-5"
            >
                <Input
                    label="食材名"
                    name="name"
                    placeholder="例: トマト"
                />
                <CategorySelect
                    label="カテゴリ"
                    name="categoryId"
                    options={categoryOptions}
                    placeholder="カテゴリを選択"
                />
                <div className="flex justify-end gap-3 pt-2">
                    <SubmitButton
                        variant="solid"
                        intent="primary"
                        loadingText="保存中…"
                    >
                        {isEdit ? '更新' : '追加'}
                    </SubmitButton>
                </div>
            </Form>
        </FormModal>
    );
};
