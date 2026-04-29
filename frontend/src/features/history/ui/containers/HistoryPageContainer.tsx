import 'server-only';

import type { HistoryListQuery } from '@/features/history/server/loader';
import { loadHistoryPage } from '@/features/history/server/loader';
import { HistoryPageView } from '@/features/history/ui/pages/HistoryPageView';

interface Props {
    inventoryId: string;
    query: HistoryListQuery;
}

export const HistoryPageContainer = async ({ inventoryId, query }: Props) => {
    const page = await loadHistoryPage(inventoryId, query);

    return <HistoryPageView {...page} />;
};