'use client';

import type { Table } from '@tanstack/react-table';
import type { PageInfo } from '@/__generated__/model';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import { ContainerListCard } from '@/features/container/ui/components/ContainerListCard';
import { Typography, SearchInput, Pagination } from '@/shared/components';

type Props = {
    table: Table<ContainerListItem>;
    onEdit: (item: ContainerListItem) => void;
    onDelete: (id: string) => void;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    pageInfo: PageInfo;
    onPageChange: (page: number) => void;
};

export const ContainerTableView = ({
    table,
    onEdit,
    onDelete,
    searchQuery,
    onSearchChange,
    pageInfo,
    onPageChange,
}: Props) => {
    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <Typography variant="caption" intent="muted" unstableClassName="pl-1">
                    保管場所一覧
                </Typography>
                <SearchInput
                    value={searchQuery}
                    onChange={onSearchChange}
                    placeholder="保管場所名で検索..."
                    className="w-64"
                />
            </div>
            <ContainerListCard onEdit={onEdit} onDelete={onDelete} table={table} />
            <Pagination pageInfo={pageInfo} onPageChange={onPageChange} />
        </section>
    );
};
