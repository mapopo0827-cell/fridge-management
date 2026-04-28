'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

import {
    Card,
    Container,
    Spinner,
    Typography,
} from '@/shared/components';
import { AppRoutePath } from '@/config/routes';
import { useRegisterVerifyPage } from '@/features/auth/hooks/useRegisterVerifyPage';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionNormal } from '@/shared/designs/animations/transitions';

export const RegisterVerifyPage = () => {
    const { isVerifying } = useRegisterVerifyPage();

    return (
        <Container
            size="full"
            center
            unstableClassName="bg-linear-to-br from-cyan-50 via-white to-sky-50"
        >
            <motion.div
                variants={fadeUp}
                initial="initial"
                animate="animate"
                transition={transitionNormal}
                className="w-full max-w-sm px-6"
            >
                <Card variant="elevated" padding="lg">
                    <div className="flex flex-col items-center gap-4 text-center">
                        {isVerifying ? <Spinner size="lg" /> : null}
                        <Typography variant="h3" align="center">
                            メール認証を確認しています
                        </Typography>
                        <Typography variant="caption" intent="muted" align="center">
                            メール内リンクを開いた場合、この画面が自動で次へ進みます。
                        </Typography>
                        {!isVerifying ? (
                            <Typography variant="caption" intent="muted" asChild>
                                <Link href={AppRoutePath.RegisterEmail}>
                                    認証メール送信画面へ戻る
                                </Link>
                            </Typography>
                        ) : null}
                    </div>
                </Card>
            </motion.div>
        </Container>
    );
};
