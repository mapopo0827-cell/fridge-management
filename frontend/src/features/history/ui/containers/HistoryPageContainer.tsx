import 'server-only';

import { loadHistoryPage } from '@/features/history/server/loader';
import { HistoryPageView } from '@/features/history/ui/pages/HistoryPageView';

interface Props {
    inventoryId: string;
}

export const HistoryPageContainer = async ({ inventoryId }: Props) => {
    const histories = await loadHistoryPage(inventoryId);

    return <HistoryPageView histories={histories} />;
};