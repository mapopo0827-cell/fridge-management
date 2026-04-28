import 'server-only';

import type { InventorySort } from '@/__generated__/model';
import { loadDashboardPage } from '@/features/dashboard/server/loader';
import { DashboardExpiringItemsView } from '@/features/dashboard/ui/views/DashboardExpiringItemsView';
import type { ListQuery } from '@/shared/query/list';

interface Props {
    query: ListQuery<InventorySort>;
}

export const DashboardExpiringItemsContainer = async ({ query }: Props) => {
    const page = await loadDashboardPage(query);

    return (
        <DashboardExpiringItemsView
            expiringItems={page.expiringItems}
            pageInfo={page.pageInfo}
        />
    );
};