'use client';

import { motion } from 'framer-motion';
import type { PageInfo } from '@/__generated__/model';
import { useHistoryTable } from '@/features/history/hooks/useHistoryTable';
import { HistoryListCard } from '@/features/history/ui/components/HistoryListCard';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';
import { Container, PageHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { stagger } from '@/shared/designs/animations/stagger';
import { transitionNormal } from '@/shared/designs/animations/transitions';

interface Props {
    histories: HistoryListItem[];
    pageInfo: PageInfo;
}

export const HistoryPageView = ({ histories, pageInfo }: Props) => {
    const table = useHistoryTable({ histories, pageInfo });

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
                    description={`${pageInfo.totalItems}件の操作記録`}
                />
                <motion.div variants={fadeUp} transition={transitionNormal}>
                    <HistoryListCard
                        table={table.table}
                        searchQuery={table.searchQuery}
                        onSearchChange={table.onSearchChange}
                        pageInfo={pageInfo}
                        onPageChange={table.onPageChange}
                    />
                </motion.div>
            </motion.div>
        </Container>
    );
};
