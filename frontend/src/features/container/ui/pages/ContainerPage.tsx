import { Suspense } from 'react';
import { ContainerSort as ContainerSortValues } from '@/__generated__/model';
import { ContainerPageContainer } from '@/features/container/ui/containers/ContainerPageContainer';
import { SkeletonTable } from '@/shared/components';
import { parseListQuery } from '@/shared/query/list';
import {
    type RawSearchParamsInput,
    resolveRawSearchParams,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export const ContainerPage = async ({ searchParams }: Props) => {
    const resolvedSearchParams = await resolveRawSearchParams(searchParams);
    const query = parseListQuery(resolvedSearchParams, Object.values(ContainerSortValues));

    return (
        <Suspense fallback={<SkeletonTable rows={8} />}>
            <ContainerPageContainer query={query} />
        </Suspense>
    );
};