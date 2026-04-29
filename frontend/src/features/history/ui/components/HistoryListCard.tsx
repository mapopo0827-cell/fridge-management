'use client';

import { motion } from 'framer-motion';
import { History } from 'lucide-react';
import type { Table } from '@tanstack/react-table';
import type { PageInfo } from '@/__generated__/model';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    Typography,
    Badge,
    EmptyState,
    SearchInput,
    Pagination,
    SortableHeader,
} from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { stagger } from '@/shared/designs/animations/stagger';
import { transitionFast } from '@/shared/designs/animations/transitions';

export interface Props {
    table: Table<HistoryListItem>;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    pageInfo: PageInfo;
    onPageChange: (page: number) => void;
}

export const HistoryListCard = ({
    table,
    searchQuery,
    onSearchChange,
    pageInfo,
    onPageChange,
}: Props) => {
    const headerGroups = table.getHeaderGroups();
    const rows = table.getRowModel().rows;

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <Typography variant="caption" intent="muted" unstableClassName="pl-1">
                    操作履歴
                </Typography>
                <SearchInput
                    value={searchQuery}
                    onChange={onSearchChange}
                    placeholder="イベント種別・内容で検索..."
                    className="w-72"
                />
            </div>

            <Card variant="elevated">
                <CardHeader>
                    <div className="flex items-center gap-2.5">
                        <div className="rounded-lg bg-gray-100 p-2">
                            <History size={18} className="text-gray-500" strokeWidth={2} />
                        </div>
                        <CardTitle>操作履歴</CardTitle>
                    </div>
                </CardHeader>
                <CardContent>
                    {rows.length === 0 ? (
                        <EmptyState
                            icon={History}
                            title="履歴がありません"
                            description="操作を行うと履歴が記録されます"
                        />
                    ) : (
                        <motion.div
                            variants={stagger}
                            initial="initial"
                            animate="animate"
                            className="relative"
                        >
                            {headerGroups[0] && (
                                <div className="mb-1 grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-2">
                                    <SortableHeader
                                        column={headerGroups[0].headers[0].column}
                                        label="イベント"
                                    />
                                    <SortableHeader
                                        column={headerGroups[0].headers[1].column}
                                        label="日時"
                                    />
                                </div>
                            )}

                            <div className="absolute left-5 top-0 bottom-0 w-px bg-linear-to-b from-gray-200 via-gray-100 to-transparent" />
                            {rows.map((row) => {
                                const history = row.original;

                                return (
                                    <motion.div
                                        key={row.id}
                                        variants={fadeUp}
                                        transition={transitionFast}
                                        className="relative flex gap-5 py-5 pl-4"
                                    >
                                        <div className="relative z-10 mt-0.5 h-3 w-3 shrink-0 rounded-full border-2 border-gray-300 bg-white shadow-sm" />
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center justify-between gap-2">
                                                <Badge size="sm">
                                                    {history.eventTypeLabel}
                                                </Badge>
                                                <Typography variant="caption" intent="muted" unstableClassName="tabular-nums shrink-0">
                                                    {history.createdAt}
                                                </Typography>
                                            </div>
                                            <div className="mt-2 rounded-xl bg-gray-50/80 px-4 py-3 border border-gray-100">
                                                {Object.entries(history.payload).map(([key, value]) => (
                                                    <Typography key={key} variant="caption" intent="muted">
                                                        <span className="font-medium text-gray-600">{key}</span>: {String(value)}
                                                    </Typography>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}
                </CardContent>
            </Card>

            <Pagination pageInfo={pageInfo} onPageChange={onPageChange} />
        </section>
    );
};
