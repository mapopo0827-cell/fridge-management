import 'server-only';

import type { InventorySort } from '@/__generated__/model';
import { loadDashboardPage } from '@/features/dashboard/server/loader';
import { DashboardStatsCard } from '@/features/dashboard/ui/components/DashboardStatsCard';
import type { ListQuery } from '@/shared/query/list';

interface Props {
    query: ListQuery<InventorySort>;
}

export const DashboardSummaryContainer = async ({ query }: Props) => {
    const page = await loadDashboardPage(query);

    return <DashboardStatsCard view={page.stats} />;
};