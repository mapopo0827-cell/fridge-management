import { ContainerPage } from '@/features/container/ui/pages/ContainerPage';
import {
    type RawSearchParamsInput,
} from '@/shared/types/searchParams';

interface Props {
    searchParams: RawSearchParamsInput;
}

export default function Page({ searchParams }: Props) {
    return <ContainerPage searchParams={searchParams} />;
}
