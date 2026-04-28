'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import type { ContainerStoreBodyBody, ContainerType } from '@/__generated__/model';
import { validationSchemas } from '@/__generated__/zod.validation';
import { Form, Input, Select, SubmitButton, FormModal } from '@/shared/components';
import { CONTAINER_TYPE_VIEW_MAP } from '@/shared/presentation/container/containerType';

export interface ContainerFormValues {
    name: string;
    type: ContainerType;
}

interface Props {
    open: boolean;
    defaultValues?: ContainerFormValues;
    onClose: () => void;
    onSubmit: (data: ContainerStoreBodyBody) => Promise<void>;
}

const CONTAINER_TYPE_OPTIONS: {
    value: ContainerType;
    label: string;
}[] = (Object.keys(CONTAINER_TYPE_VIEW_MAP) as ContainerType[]).map(
    (type) => ({
        value: type,
        label: CONTAINER_TYPE_VIEW_MAP[type].label,
    })
);

export const ContainerFormModal = ({ open, defaultValues, onClose, onSubmit }: Props) => {
    const isEdit = !!defaultValues;

    return (
        <FormModal
            isOpen={open}
            onClose={onClose}
            title={isEdit ? '保管場所を編集' : '保管場所を追加'}
        >
            <Form<ContainerStoreBodyBody>
                key={defaultValues?.name ?? '__new__'}
                formOptions={{
                    resolver: zodResolver(validationSchemas.ContainerStoreRequest),
                    defaultValues: isEdit
                        ? { name: defaultValues.name, type: defaultValues.type }
                        : { name: '', type: 'fridge' },
                }}
                onSubmit={onSubmit}
                unstableClassName="space-y-5"
            >
                <Input
                    label="保管場所名"
                    name="name"
                    placeholder="例: メイン冷蔵庫"
                />
                <Select
                    label="種別"
                    name="type"
                    options={[...CONTAINER_TYPE_OPTIONS]}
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
