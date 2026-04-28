import { InventoryDetailPage } from '@/features/inventory/ui/pages/InventoryDetailPage';

type Props = {
    params: { id: string };
};

export default async function Page({ params }: Props) {
    return <InventoryDetailPage inventoryId={params.id} />;
}
