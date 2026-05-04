export const dynamic = 'force-dynamic';

import { InventoryDetailPage } from '@/features/inventory/ui/pages/InventoryDetailPage';

type Props = {
    params: Promise<{ id: string }>;
};

/**
 * 在庫詳細ページ
 */
export default async function Page({ params }: Props) {
    const { id } = await params;

    return <InventoryDetailPage inventoryId={id} />;
}
