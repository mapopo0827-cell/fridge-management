import { HistoryPage } from '@/features/history/ui/pages/HistoryPage';
import type { RawSearchParamsInput } from '@/shared/types/searchParams';

type Props = {
    params: Promise<{ id: string }>;
    searchParams: RawSearchParamsInput;
};

export default async function Page({ params, searchParams }: Props) {
    const { id } = await params;

    return <HistoryPage inventoryId={id} searchParams={searchParams} />;
}