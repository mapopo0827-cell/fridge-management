export const dynamic = 'force-dynamic';

import { FoodPage } from '@/features/food/ui/pages/FoodPage';
import {
    type RawSearchParamsInput,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

/**
 * 食品管理ページ
 */
export default function Page({ searchParams }: Props) {
    return <FoodPage searchParams={searchParams} />;
}