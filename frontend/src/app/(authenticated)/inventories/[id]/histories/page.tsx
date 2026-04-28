import { HistoryPage } from '@/features/history/ui/pages/HistoryPage';

// TODO: これも searchParams にするべきかも
type Props = {
    params: { id: string };
};

export default async function Page({ params }: Props) {
    return <HistoryPage inventoryId={params.id} />;
}