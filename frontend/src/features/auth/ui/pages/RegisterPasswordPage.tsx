'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Resolver } from 'react-hook-form';

import { useRegisterPasswordPage } from '@/features/auth/hooks/useRegisterPasswordPage';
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
import type { RegisterPasswordFormValues } from '@/features/auth/view-models/registerFlow';

const registerPasswordFormSchema = validationSchemas.RegisterPasswordRequest.pick({
    password: true,
    password_confirmation: true,
});

const registerPasswordResolver = zodResolver(
    registerPasswordFormSchema,
) as Resolver<RegisterPasswordFormValues>;

export const RegisterPasswordPage = () => {
    const { onSubmit } = useRegisterPasswordPage();

    return (
        <Container
            size="full"
            center
            unstableClassName="bg-linear-to-br from-sky-50 via-white to-emerald-50"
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
                        パスワード設定
                    </Typography>
                    <Typography
                        variant="caption"
                        intent="muted"
                        align="center"
                        unstableClassName="mt-2"
                    >
                        アカウントを有効化します
                    </Typography>
                </motion.header>

                <motion.div variants={fadeUp} transition={transitionNormal}>
                    <Card variant="elevated" padding="lg">
                        <Form<RegisterPasswordFormValues>
                            formOptions={{
                                resolver: registerPasswordResolver,
                            }}
                            onSubmit={onSubmit}
                            unstableClassName="space-y-5"
                        >
                            <Input
                                label="パスワード"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                            />
                            <Input
                                label="パスワード確認"
                                name="password_confirmation"
                                type="password"
                                placeholder="••••••••"
                            />
                            <SubmitButton fullWidth size="lg">
                                登録を完了する
                            </SubmitButton>
                        </Form>
                    </Card>
                </motion.div>

                <motion.footer
                    variants={fadeUp}
                    transition={transitionNormal}
                    className="mt-6 text-center"
                >
                    <Typography variant="caption" intent="muted" asChild>
                        <Link href={AppRoutePath.Login}>ログイン画面に戻る</Link>
                    </Typography>
                </motion.footer>
            </motion.div>
        </Container>
    );
};
