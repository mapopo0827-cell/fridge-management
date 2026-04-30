import { SortOrder } from '@/__generated__/model';

/**
 * DataTableで使用する正規化済みクエリ
 */
export type DataTableQuery<TSort extends string = string> = {
    page: number;
    sort?: TSort;
    order?: SortOrder;
    q?: string;
};
