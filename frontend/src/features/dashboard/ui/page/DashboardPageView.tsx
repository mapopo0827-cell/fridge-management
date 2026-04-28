'use client';

import { motion } from 'framer-motion';
import { useDashboardTable } from '@/features/dashboard/hooks/useDashboardTable';
import { DashboardStatsCard } from '@/features/dashboard/ui/components/DashboardStatsCard';
import { ExpiringItemsCard } from '@/features/dashboard/ui/components/ExpiringItemsCard';
import type { DashboardPageView as DashboardPageViewModel } from '@/features/dashboard/view-models/DashboardPageView';
import { PageHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import { tableStagger } from '@/shared/designs/animations/stagger';

// TODO:まさかの使てない？
export const DashboardPageView = ({ stats, expiringItems, pageInfo }: DashboardPageViewModel) => {
    const table = useDashboardTable({ items: expiringItems, pageInfo });

    return (
        <motion.div
            variants={tableStagger}
            initial="initial"
            animate="animate"
            className="space-y-10"
        >
            <PageHeader
                iconName="layoutDashboard"
                title="ダッシュボード"
                description={`${pageInfo.totalItems}件の在庫`}
            />

            {/*　ステータスカード */}
            <DashboardStatsCard view={stats} />

            {/* 期限間近リスト */}
            <motion.div variants={fadeUp} transition={transitionFast}>
                <ExpiringItemsCard
                    table={table.table}
                    searchQuery={table.searchQuery}
                    onSearchChange={table.onSearchChange}
                    pageInfo={pageInfo}
                    onPageChange={table.onPageChange}
                />
            </motion.div>
        </motion.div>
    );
};
