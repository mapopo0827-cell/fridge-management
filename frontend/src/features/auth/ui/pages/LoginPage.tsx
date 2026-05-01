'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';

import { useLoginPage } from '@/features/auth/hooks/useLoginPage';
import { AppRoutePath } from '@/config/routes';
import type { LoginRequest } from '@/__generated__/model';
import { validationSchemas } from '@/__generated__/zod.validation';
import {
    Container,
    Card,
    Typography,
    Form,
    Input,
    SubmitButton,
} from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionNormal } from '@/shared/designs/animations/transitions';
import { stagger } from '@/shared/designs/animations/stagger';

export const LoginPage = () => {
    const { onSubmit } = useLoginPage();

    return (
        <Container
            size="full"
            center
            unstableClassName="bg-linear-to-br from-gray-50 via-white to-gray-100"
        >
            <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="w-full max-w-sm px-6"
            >
                {/* ロゴ */}
                <motion.header
                    variants={fadeUp}
                    transition={transitionNormal}
                    className="mb-2 text-center"
                >
                    <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gray-900 shadow-md">
                        <span className="text-base font-bold leading-none text-white tracking-tight">
                            F
                        </span>
                    </div>
                    <Typography variant="h2" align="center">
                        冷蔵庫管理
                    </Typography>
                    <Typography
                        variant="caption"
                        intent="muted"
                        align="center"
                    >
                        アカウントにログインして始めましょう
                    </Typography>
                </motion.header>

                {/* ログインカード */}
                <motion.div variants={fadeUp} transition={transitionNormal}>
                    <Card variant="elevated" padding="lg">
                        <Form<LoginRequest>
                            formOptions={{
                                resolver: zodResolver(
                                    validationSchemas.LoginRequest,
                                ),
                            }}
                            onSubmit={onSubmit}
                            unstableClassName="space-y-5"
                        >
                            <Input
                                label="メールアドレス"
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                            />
                            <Input
                                label="パスワード"
                                name="password"
                                type="password"
                                placeholder="••••••••"
                            />
                            <SubmitButton
                                variant="solid"
                                intent="primary"
                                size="lg"
                                fullWidth
                                loadingText="ログイン中…"
                            >
                                ログイン
                            </SubmitButton>
                        </Form>
                    </Card>
                </motion.div>
                {/* フッター */}
                <motion.footer
                    variants={fadeUp}
                    transition={transitionNormal}
                    className="mt-8 space-y-2 text-center"
                >
                    <div className="flex flex-col gap-2 items-center">
                        <Link href={AppRoutePath.RegisterEmail}>
                            メールアドレスで登録
                        </Link>
                        <Link href={AppRoutePath.PasswordResetRequest}>
                            パスワードを忘れた場合
                        </Link>
                        <Typography
                            variant="caption"
                            intent="muted"
                            align="center"
                        >
                            &copy; 2026 Fridge Management
                        </Typography>
                    </div>
                </motion.footer>
            </motion.div>
        </Container>
    );
};