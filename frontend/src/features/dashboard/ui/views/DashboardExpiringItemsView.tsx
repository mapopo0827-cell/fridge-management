'use client';

import type { PageInfo } from '@/__generated__/model';
import { useDashboardTable } from '@/features/dashboard/hooks/useDashboardTable';
import { ExpiringItemsCard } from '@/features/dashboard/ui/components/ExpiringItemsCard';
import type { DashboardExpiringItemView } from '@/features/dashboard/view-models/DashboardExpiringItemView';

interface Props {
    expiringItems: DashboardExpiringItemView[];
    pageInfo: PageInfo;
}

export const DashboardExpiringItemsView = ({ expiringItems, pageInfo }: Props) => {
    const table = useDashboardTable({ items: expiringItems, pageInfo });

    return (
        <ExpiringItemsCard
            table={table.table}
            searchQuery={table.searchQuery}
            onSearchChange={table.onSearchChange}
            pageInfo={pageInfo}
            onPageChange={table.onPageChange}
        />
    );
};