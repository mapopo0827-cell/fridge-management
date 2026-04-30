'use client';

import { motion } from 'framer-motion';
import type { Table } from '@tanstack/react-table';
import type { PageInfo } from '@/__generated__/model';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';
import { InventoryListCard } from '@/features/inventory/ui/components/InventoryListCard';
import { Typography, SearchInput, Pagination } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';

interface Props {
    table: Table<InventoryListItem>;
    onConsume: (id: string, quantity: number) => void;
    onDiscard: (id: string) => void;
    onExpire: (id: string) => void;
    onEdit: (item: InventoryListItem) => void;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    pageInfo: PageInfo;
    onPageChange: (page: number) => void;
}

export const InventoryTableView = ({
    table,
    onConsume,
    onDiscard,
    onExpire,
    onEdit,
    searchQuery,
    onSearchChange,
    pageInfo,
    onPageChange,
}: Props) => {
    return (
        <motion.div variants={fadeUp} transition={transitionFast} className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <Typography variant="label">在庫一覧</Typography>
                <SearchInput
                    value={searchQuery}
                    onChange={onSearchChange}
                    placeholder="食材名・保管場所で検索..."
                    className="w-72"
                />
            </div>
            <InventoryListCard
                onConsume={onConsume}
                onDiscard={onDiscard}
                onExpire={onExpire}
                onEdit={onEdit}
                table={table}
            />
            <Pagination pageInfo={pageInfo} onPageChange={onPageChange} />
        </motion.div>
    );
};