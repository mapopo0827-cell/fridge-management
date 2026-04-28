import type { FoodResponse } from '@/__generated__/model';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';

export const buildFoodListItemViewModel = (
    foods: FoodResponse[],
): FoodListItem[] => {
    return foods.map((food) => ({
        id: food.id,
        name: food.name,
        categoryId: food.categoryId ?? '',
        categoryName: food.categoryName ?? '未分類',
        createdAt: food.createdAt,
    }));
};
