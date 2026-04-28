import { InventoryPage } from '@/features/inventory/ui/pages/InventoryPage';
import type { RawSearchParamsInput } from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export default function Page({ searchParams }: Props) {
    return <InventoryPage searchParams={searchParams} />;
}