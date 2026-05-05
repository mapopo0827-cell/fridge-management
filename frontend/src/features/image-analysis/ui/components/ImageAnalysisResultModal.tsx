'use client';

import { useEffect } from 'react';
import { Minus, Plus, X, Check } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { useImageAnalysisResultRegistration } from '@/features/image-analysis/hooks/useImageAnalysisResultRegistration';
import type { ImageAnalysisResultFormValues } from '@/features/image-analysis/hooks/useImageAnalysisResultRegistration';
import { Button, CategorySelect, Form, FormModal, Input, Select, SubmitButton, Typography } from '@/shared/components';

export const ImageAnalysisResultModal = () => {
    const {
        isOpen,
        initialValues,
        categoryOptions,
        containers,
        isPending,
        close,
        submit,
    } = useImageAnalysisResultRegistration();

    const methods = useForm<ImageAnalysisResultFormValues>({
        defaultValues: initialValues,
    });
    const items = useWatch({ control: methods.control, name: 'items' }) ?? [];

    useEffect(() => {
        methods.reset(initialValues);
    }, [initialValues, methods]);

    const containerOptions = containers.map((container) => ({
        label: container.name,
        value: container.id,
    }));

    return (
        <FormModal
            isOpen={isOpen}
            onClose={close}
            title="解析結果を追加"
        >
            <Form<ImageAnalysisResultFormValues>
                methods={methods}
                onSubmit={submit}
                unstableClassName="space-y-5"
            >
                <Select
                    label="保管場所"
                    name="containerId"
                    options={containerOptions}
                />

                <div className="max-h-72 space-y-3 overflow-y-auto">
                    {items.map((item, index) => (
                        <div
                            key={item.id}
                            className="space-y-3 rounded-lg border border-gray-200 p-3"
                        >
                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                <Input<ImageAnalysisResultFormValues>
                                    label="食材名"
                                    name={`items.${index}.name` as const}
                                    placeholder="例: トマト"
                                />
                                <CategorySelect<ImageAnalysisResultFormValues>
                                    label="カテゴリ"
                                    name={`items.${index}.categoryId` as const}
                                    options={categoryOptions}
                                    placeholder="カテゴリを選択"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                <Typography variant="caption" intent="muted">個数</Typography>
                                <Button
                                    variant="outline"
                                    intent="secondary"
                                    size="sm"
                                    type="button"
                                    onClick={() => methods.setValue(
                                        `items.${index}.quantity`,
                                        Math.max(1, item.quantity - 1),
                                        { shouldDirty: true },
                                    )}
                                >
                                    <Minus size={14} />
                                </Button>
                                <Typography variant="label">{item.quantity}</Typography>
                                <Button
                                    variant="outline"
                                    intent="secondary"
                                    size="sm"
                                    type="button"
                                    onClick={() => methods.setValue(
                                        `items.${index}.quantity`,
                                        item.quantity + 1,
                                        { shouldDirty: true },
                                    )}
                                >
                                    <Plus size={14} />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-end gap-2 pt-2">
                    <Button variant="outline" intent="secondary" size="sm" type="button" icon={<X />} onClick={close}>
                        キャンセル
                    </Button>
                    <SubmitButton
                        variant="solid"
                        intent="primary"
                        size="sm"
                        icon={<Check />}
                        disabled={isPending}
                        loadingText="登録中..."
                    >
                        追加する
                    </SubmitButton>
                </div>
            </Form>
        </FormModal>
    );
};
