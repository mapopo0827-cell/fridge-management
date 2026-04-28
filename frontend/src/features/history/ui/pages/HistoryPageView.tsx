'use client';

import { motion } from 'framer-motion';
import { HistoryListCard } from '@/features/history/ui/components/HistoryListCard';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';
import { Container, PageHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { stagger } from '@/shared/designs/animations/stagger';
import { transitionNormal } from '@/shared/designs/animations/transitions';

interface Props {
    histories: HistoryListItem[];
}

export const HistoryPageView = ({ histories }: Props) => {
    return (
        <Container size="md">
            <motion.div
                variants={stagger}
                initial="initial"
                animate="animate"
                className="space-y-6"
            >
                <PageHeader
                    iconName="history"
                    title="在庫履歴"
                    description={`${histories.length}件の操作記録`}
                />
                <motion.div variants={fadeUp} transition={transitionNormal}>
                    <HistoryListCard histories={histories} />
                </motion.div>
            </motion.div>
        </Container>
    );
};
