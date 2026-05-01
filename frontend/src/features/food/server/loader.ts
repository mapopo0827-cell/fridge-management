import 'server-only';

import { serverApiOrThrow } from '@/shared/api/runtime/server-api';
import { getList } from '@/shared/api/client/list';
import type { ListCategories200, ListContainers200, FoodSort, ListFoods200, PageInfo } from '@/__generated__/model';
import { buildFoodListItemViewModel } from '@/features/food/assemblers/buildFoodListItemViewModel';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';
import type { ListQuery } from '@/shared/query/list';

export interface FoodPageResult {
    foods: FoodListItem[];
    categories: CategorySelectOption[];
    containers: CategorySelectOption[];
    pageInfo: PageInfo;
}

export async function loadFoodPage(
    params: ListQuery<FoodSort> = {},
): Promise<FoodPageResult> {
    const [foodData, categoryData, containerData] = await Promise.all([
        getList<ListFoods200, FoodSort>('/foods', params),
        serverApiOrThrow<ListCategories200>('/categories?page=1&perPage=100', {
            next: { revalidate: 60 },
        }),
        serverApiOrThrow<ListContainers200>('/containers?page=1&perPage=100', {
            next: { revalidate: 60 },
        }),
    ]);

    return {
        foods: buildFoodListItemViewModel(foodData.items),
        categories: categoryData.items.map((category) => ({
            label: category.name,
            value: category.id,
        })),
        containers: containerData.items.map((container) => ({
            label: container.name,
            value: container.id,
        })),
        pageInfo: foodData.pageInfo,
    };
}
