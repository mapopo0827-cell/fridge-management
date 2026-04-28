'use client';

import { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast as sonner } from 'sonner';
import type { UserResponse } from '@/__generated__/model';
import { Card, CardContent, CardHeader, CardTitle, Form, Input, SubmitButton } from '@/shared/components';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import type { ActionResult } from '@/shared/actions/type';
import { authStore } from '@/features/auth/stores/authStore';
import { updateProfileAction } from '@/app/(authenticated)/profile/actions';

// TODO:openapiで生成される型を利用するように修正する
const profileSchema = z.object({
    name: z
        .string()
        .min(1, 'ユーザー名は必須です')
        .max(255, 'ユーザー名は255文字以内で入力してください'),
    email: z
        .string()
        .min(1, 'メールアドレスは必須です')
        .email('メールアドレスの形式が正しくありません')
        .max(255, 'メールアドレスは255文字以内で入力してください'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface Props {
    user: UserResponse;
}

export const ProfileForm = ({ user }: Props) => {
    const [result, setResult] = useState<ActionResult<UserResponse> | null>(null);
    const [isPending, startTransition] = useTransition();

    useActionErrorHandler(result);

    const onSubmit = async (values: ProfileFormValues) => {
        startTransition(async () => {
            setResult(null);
            const actionResult = await updateProfileAction(values);

            if (!actionResult.ok) {
                setResult(actionResult);
                return;
            }

            // Sidebar の表示名も同じ store を参照しているため、更新結果を即時反映する。
            authStore.getState().setUser(actionResult.data);
            sonner.success('プロフィールを更新しました');
        });
    };

    return (
        <Card variant="elevated" unstableClassName="border border-gray-200/80">
            <CardHeader>
                <CardTitle>ユーザー情報</CardTitle>
            </CardHeader>
            <CardContent>
                <Form<ProfileFormValues>
                    formOptions={{
                        resolver: zodResolver(profileSchema),
                        defaultValues: {
                            name: user.name,
                            email: user.email,
                        },
                    }}
                    onSubmit={onSubmit}
                    unstableClassName="space-y-5"
                >
                    <Input label="ユーザー名" name="name" placeholder="ユーザー名" />
                    <Input label="メールアドレス" name="email" placeholder="example@example.com" />
                    <div className="flex justify-end">
                        <SubmitButton
                            variant="solid"
                            intent="primary"
                            loadingText="更新中..."
                            disabled={isPending}
                        >
                            更新する
                        </SubmitButton>
                    </div>
                </Form>
            </CardContent>
        </Card>
    );
};
