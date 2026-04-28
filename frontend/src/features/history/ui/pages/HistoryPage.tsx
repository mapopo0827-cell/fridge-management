import { Suspense } from 'react';
import { Container, SkeletonList } from '@/shared/components';
import { HistoryPageContainer } from '@/features/history/ui/containers/HistoryPageContainer';

interface Props {
    inventoryId: string;
}

export const HistoryPage = ({ inventoryId }: Props) => {
    return (
        <Container size="md">
            <Suspense fallback={<SkeletonList items={6} />}>
                <HistoryPageContainer inventoryId={inventoryId} />
            </Suspense>
        </Container>
    );
};