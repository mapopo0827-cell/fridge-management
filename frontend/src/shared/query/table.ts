import { SortOrder } from '@/__generated__/model';

export type DataTableQuery<TSort extends string = string> = {
    page: number;
    sort?: TSort;
    order?: SortOrder;
    q?: string;
};