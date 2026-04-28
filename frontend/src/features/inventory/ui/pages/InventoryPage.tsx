import { Suspense } from 'react';
import { InventorySort as InventorySortValues } from '@/__generated__/model';
import { InventoryAddButton } from '@/features/inventory/ui/components/InventoryAddButton';
import { InventorySummaryContainer } from '@/features/inventory/ui/containers/InventorySummaryContainer';
import { InventoryTableContainer } from '@/features/inventory/ui/containers/InventoryTableContainer';
import type { InventoryListQuery } from '@/features/inventory/server/loaders/loader';
import {
    PageHeader,
    SkeletonCard,
    SkeletonTable,
} from '@/shared/components';
import { parseListQuery, getFirstValue } from '@/shared/query/list';
import {
    type RawSearchParamsInput,
    resolveRawSearchParams,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export const InventoryPage = async ({ searchParams }: Props) => {
    const resolvedSearchParams = await resolveRawSearchParams(searchParams);

    const query: InventoryListQuery = {
        ...parseListQuery(resolvedSearchParams, Object.values(InventorySortValues)),
        containerId: getFirstValue(resolvedSearchParams.containerId),
        foodId: getFirstValue(resolvedSearchParams.foodId),
        expiredBefore: getFirstValue(resolvedSearchParams.expiredBefore),
    };

    return (
        <div className="space-y-10">
            <div className="flex items-start justify-between gap-4">
                <PageHeader
                    iconName="clipboardList"
                    title="在庫管理"
                    description="在庫状況を確認し、消費・廃棄を記録できます"
                />
                <div className="shrink-0">
                    <InventoryAddButton />
                </div>
            </div>

            <Suspense fallback={<SkeletonCard cards={3} />}>
                <InventorySummaryContainer query={query} />
            </Suspense>

            <Suspense fallback={<SkeletonTable rows={8} />}>
                <InventoryTableContainer query={query} />
            </Suspense>
        </div>
    );
};
