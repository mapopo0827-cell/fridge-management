import { Suspense } from 'react';
import { FoodSort as FoodSortValues } from '@/__generated__/model';
import { FoodPageContainer } from '@/features/food/ui/containers/FoodPageContainer';
import { SkeletonTable } from '@/shared/components';
import { parseListQuery } from '@/shared/query/list';
import {
    type RawSearchParamsInput,
    resolveRawSearchParams,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export const FoodPage = async ({ searchParams }: Props) => {
    const resolvedSearchParams = await resolveRawSearchParams(searchParams);
    const query = parseListQuery(resolvedSearchParams, Object.values(FoodSortValues));

    return (
        <Suspense fallback={<SkeletonTable rows={8} />}>
            <FoodPageContainer query={query} />
        </Suspense>
    );
};