import 'server-only';

import type { ContainerSort } from '@/__generated__/model';
import { loadContainerPage } from '@/features/container/server/loader';
import { ContainerPageView } from '@/features/container/ui/views/ContainerPageView';
import type { ListQuery } from '@/shared/query/list';

interface Props {
    query: ListQuery<ContainerSort>;
}

export const ContainerPageContainer = async ({ query }: Props) => {
    const page = await loadContainerPage(query);

    return <ContainerPageView {...page} />;
};