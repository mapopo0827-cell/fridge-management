import { HistoryPage } from '@/features/history/ui/pages/HistoryPage';
import type { RawSearchParamsInput } from '@/shared/types/searchParams';

type Props = {
    params: Promise<{ id: string }>;
    searchParams: Promise<RawSearchParamsInput>;
};

/**
 * 在庫履歴ページ
 */
export default async function Page({ params, searchParams }: Props) {
    const { id } = await params;
    const sp = await searchParams;

    return <HistoryPage inventoryId={id} searchParams={sp} />;
}
