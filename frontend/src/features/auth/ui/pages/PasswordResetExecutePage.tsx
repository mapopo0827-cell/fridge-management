'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Resolver } from 'react-hook-form';

import { usePasswordResetExecutePage } from '@/features/auth/hooks/usePasswordResetExecutePage';
import { validationSchemas } from '@/__generated__/zod.validation';
import {
    Card,
    Container,
    Form,
    Input,
    SubmitButton,
    Typography,
} from '@/shared/components';
import { AppRoutePath } from '@/config/routes';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionNormal } from '@/shared/designs/animations/transitions';
import { stagger } from '@/shared/designs/animations/stagger';
import type { PasswordResetExecuteFormValues } from '@/features/auth/view-models/registerFlow';

const passwordResetExecuteSchema = validationSchemas.PasswordResetExecuteRequest.pick({
    password: true,
    password_confirmation: true,
});

const passwordResetExecuteResolver = zodResolver(
    passwordResetExecuteSchema,
) as Resolver<PasswordResetExecuteFormValues>;

export const PasswordResetExecutePage = () => {
    const { onSubmit, email, isReady, isCompleted } = usePasswordResetExecutePage();

    return (
        <Container
            size="full"
            center
            unstableClassName="bg-linear-to-br from-sky-50 via-white to-teal-50"
        >
            <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="w-full max-w-sm px-6"
            >
                <motion.header
                    variants={fadeUp}
                    transition={transitionNormal}
                    className="mb-8 text-center"
                >
                    <Typography variant="h2" align="center">
                        新しいパスワード設定
                    </Typography>
                    <Typography
                        variant="caption"
                        intent="muted"
                        align="center"
                        unstableClassName="mt-2"
                    >
                        新しいパスワードを入力してください
                    </Typography>
                </motion.header>

                <motion.div variants={fadeUp} transition={transitionNormal}>
                    <Card variant="elevated" padding="lg">
                        {!isCompleted ? (
                            <Form<PasswordResetExecuteFormValues>
                                formOptions={{
                                    resolver: passwordResetExecuteResolver,
                                    defaultValues: {
                                        password: '',
                                        password_confirmation: '',
                                    },
                                }}
                                onSubmit={onSubmit}
                                unstableClassName="space-y-5"
                            >
                                <div className="space-y-1.5">
                                    <Typography variant="caption" intent="muted">
                                        メールアドレス
                                    </Typography>
                                    <Typography variant="body" unstableClassName="break-all">
                                        {email || '未指定'}
                                    </Typography>
                                </div>
                                {!isReady ? (
                                    <Typography variant="caption" intent="danger">
                                        リンクが無効です。再度パスワード再設定メールを送信してください。
                                    </Typography>
                                ) : null}
                                <Input
                                    label="新しいパスワード"
                                    name="password"
                                    type="password"
                                    placeholder="••••••••"
                                />
                                <Input
                                    label="新しいパスワード（確認）"
                                    name="password_confirmation"
                                    type="password"
                                    placeholder="••••••••"
                                />

                                <SubmitButton fullWidth size="lg" disabled={!isReady}>
                                    パスワードを更新
                                </SubmitButton>
                            </Form>
                        ) : (
                            <Typography
                                variant="body"
                                align="center"
                                intent="muted"
                            >
                                パスワードを更新しました。ログイン画面へ移動します。
                            </Typography>
                        )}
                    </Card>
                </motion.div>

                <motion.footer
                    variants={fadeUp}
                    transition={transitionNormal}
                    className="mt-6 text-center"
                >
                    <Typography variant="caption" intent="muted" asChild>
                        <Link href={AppRoutePath.Login}>
                            ログイン画面に戻る
                        </Link>
                    </Typography>
                </motion.footer>
            </motion.div>
        </Container>
    );
};
