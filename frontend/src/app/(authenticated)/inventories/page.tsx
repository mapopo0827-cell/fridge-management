export const dynamic = 'force-dynamic';

import { InventoryPage } from '@/features/inventory/ui/pages/InventoryPage';
import type { RawSearchParamsInput } from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

/**
 * 在庫管理ページ
 */
export default function Page({ searchParams }: Props) {
    return <InventoryPage searchParams={searchParams} />;
}