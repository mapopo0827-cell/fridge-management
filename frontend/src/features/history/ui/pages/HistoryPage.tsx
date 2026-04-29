import { Suspense } from 'react';
import { InventoryHistorySort } from '@/__generated__/model';
import { Container, SkeletonList } from '@/shared/components';
import { parseListQuery } from '@/shared/query/list';
import {
    type RawSearchParamsInput,
    resolveRawSearchParams,
} from '@/shared/types/searchParams';
import { HistoryPageContainer } from '@/features/history/ui/containers/HistoryPageContainer';

interface Props {
    inventoryId: string;
    searchParams: RawSearchParamsInput;
}

export const HistoryPage = async ({ inventoryId, searchParams }: Props) => {
    const resolvedSearchParams = await resolveRawSearchParams(searchParams);
    const query = parseListQuery(
        resolvedSearchParams,
        Object.values(InventoryHistorySort),
    );

    return (
        <Container size="md">
            <Suspense fallback={<SkeletonList items={6} />}>
                <HistoryPageContainer inventoryId={inventoryId} query={query} />
            </Suspense>
        </Container>
    );
};