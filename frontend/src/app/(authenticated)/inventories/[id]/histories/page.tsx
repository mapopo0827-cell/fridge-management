import { HistoryPage } from '@/features/history/ui/pages/HistoryPage';

// TODO: これも searchParams にするべきかも
type Props = {
    params: Promise<{ id: string }>;
};

export default async function Page({ params }: Props) {
    const { id } = await params;

    return <HistoryPage inventoryId={id} />;
}