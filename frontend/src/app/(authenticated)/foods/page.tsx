import { FoodPage } from '@/features/food/ui/pages/FoodPage';
import {
    type RawSearchParamsInput,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export default function Page({ searchParams }: Props) {
    return <FoodPage searchParams={searchParams} />;
}