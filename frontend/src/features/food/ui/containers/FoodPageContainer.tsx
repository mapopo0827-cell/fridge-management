import 'server-only';

import type { FoodSort } from '@/__generated__/model';
import { loadFoodPage } from '@/features/food/server/loader';
import { FoodPageView } from '@/features/food/ui/views/FoodPageView';
import type { ListQuery } from '@/shared/query/list';

interface Props {
    query: ListQuery<FoodSort>;
}

export const FoodPageContainer = async ({ query }: Props) => {
    const page = await loadFoodPage(query);

    return <FoodPageView {...page} />;
};