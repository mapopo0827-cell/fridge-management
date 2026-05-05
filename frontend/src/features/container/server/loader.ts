import 'server-only';

import { getList } from '@/shared/api/client/list';
import { containerCache } from '@/shared/cache/container';

import type {
    ContainerSort,
    ListContainers200,
    PageInfo,
} from '@/__generated__/model';

import { buildContainerListItemViewModel } from '@/features/container/assemblers/buildContainerListItemViewModel';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import type { ListQuery } from '@/shared/query/list';

export interface ContainerPageResult {
    containers: ContainerListItem[];
    pageInfo: PageInfo;
}

export async function loadContainerPage(
    params: ListQuery<ContainerSort> = {},
): Promise<ContainerPageResult> {
    const data = await getList<ListContainers200, ContainerSort>(
        '/containers',
        params,
        {
            tags: [
                containerCache.list,
            ],
        },
    );

    return {
        containers: buildContainerListItemViewModel(data.items),
        pageInfo: data.pageInfo,
    };
}
