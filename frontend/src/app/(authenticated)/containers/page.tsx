export const dynamic = 'force-dynamic';

import { ContainerPage } from '@/features/container/ui/pages/ContainerPage';
import { type RawSearchParamsInput } from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

/**
 * 保管場所一覧ページ
 */
export default function Page({ searchParams }: Props) {
    return <ContainerPage searchParams={searchParams} />;
}
