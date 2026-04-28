import { DashboardPage } from '@/features/dashboard/ui/page/DashboardPage';
import {
    type RawSearchParamsInput,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export default function Page({ searchParams }: Props) {
    return <DashboardPage searchParams={searchParams} />;
}
