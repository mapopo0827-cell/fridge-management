'use client';

import type { Table } from '@tanstack/react-table';
import type { PageInfo } from '@/__generated__/model';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import { FoodListCard } from '@/features/food/ui/components/FoodListCard';
import { Typography, SearchInput, Pagination } from '@/shared/components';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';

type Props = {
    table: Table<FoodListItem>;
    onEdit: (item: FoodListItem) => void;
    onDelete: (id: string) => void;
    onAddInventory: (id: string) => void;
    containerOptions: CategorySelectOption[];
    selectedContainerId: string;
    onContainerChange: (value: string) => void;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    pageInfo: PageInfo;
    onPageChange: (page: number) => void;
};

export const FoodTableView = ({
    table,
    onEdit,
    onDelete,
    onAddInventory,
    containerOptions,
    selectedContainerId,
    onContainerChange,
    searchQuery,
    onSearchChange,
    pageInfo,
    onPageChange,
}: Props) => {
    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <Typography variant="caption" intent="muted" unstableClassName="pl-1">
                    食材一覧
                </Typography>
                <div className="flex items-center gap-3">
                    <select
                        value={selectedContainerId}
                        onChange={(event) => onContainerChange(event.target.value)}
                        className="w-56 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm"
                    >
                        {containerOptions.map((container) => (
                            <option key={container.value} value={container.value}>
                                {container.label}
                            </option>
                        ))}
                    </select>
                    <SearchInput
                        value={searchQuery}
                        onChange={onSearchChange}
                        placeholder="食材名で検索..."
                        className="w-64"
                    />
                </div>
            </div>
            <FoodListCard
                onEdit={onEdit}
                onDelete={onDelete}
                onAddInventory={onAddInventory}
                table={table}
            />
            <Pagination pageInfo={pageInfo} onPageChange={onPageChange} />
        </section>
    );
};
