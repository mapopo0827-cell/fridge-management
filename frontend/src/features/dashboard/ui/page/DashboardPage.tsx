import { Suspense } from 'react';
import { InventorySort as InventorySortValues } from '@/__generated__/model';
import { DashboardExpiringItemsContainer } from '@/features/dashboard/ui/containers/DashboardExpiringItemsContainer';
import { DashboardSummaryContainer } from '@/features/dashboard/ui/containers/DashboardSummaryContainer';
import { PageHeader, SkeletonCard, SkeletonTable } from '@/shared/components';
import { parseListQuery } from '@/shared/query/list';
import {
    type RawSearchParamsInput,
    resolveRawSearchParams,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export const DashboardPage = async ({ searchParams }: Props) => {
    const resolvedSearchParams = await resolveRawSearchParams(searchParams);
    const query = parseListQuery(resolvedSearchParams, Object.values(InventorySortValues));

    return (
        <div className="space-y-10">
            <PageHeader
                iconName="layoutDashboard"
                title="ダッシュボード"
                description="在庫・保管場所・期限状況を確認できます"
            />

            <Suspense fallback={<SkeletonCard cards={4} className="md:grid-cols-2 lg:grid-cols-4" />}>
                <DashboardSummaryContainer query={query} />
            </Suspense>

            <Suspense fallback={<SkeletonTable rows={6} />}>
                <DashboardExpiringItemsContainer query={query} />
            </Suspense>
        </div>
    );
};