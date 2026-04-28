'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { zodResolver } from '@hookform/resolvers/zod';

import { useRegisterEmailPage } from '@/features/auth/hooks/useRegisterEmailPage';
import type { RegisterEmailRequest } from '@/__generated__/model';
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

export const RegisterEmailPage = () => {
    const { onSubmit } = useRegisterEmailPage();

    return (
        <Container
            size="full"
            center
            unstableClassName="bg-linear-to-br from-emerald-50 via-white to-cyan-50"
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
                        メールアドレスで登録
                    </Typography>
                    <Typography
                        variant="caption"
                        intent="muted"
                        align="center"
                        unstableClassName="mt-2"
                    >
                        認証メールを送信します
                    </Typography>
                </motion.header>

                <motion.div variants={fadeUp} transition={transitionNormal}>
                    <Card variant="elevated" padding="lg">
                        <Form<RegisterEmailRequest>
                            formOptions={{
                                resolver: zodResolver(
                                    validationSchemas.RegisterEmailRequest,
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
                            <SubmitButton fullWidth size="lg">
                                認証メールを送信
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
