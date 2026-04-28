'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import type { Table } from '@tanstack/react-table';
import type { PageInfo } from '@/__generated__/model';
import type { DashboardExpiringItemView } from '@/features/dashboard/view-models/DashboardExpiringItemView';
import { Typography, Badge, SearchInput, Pagination, SortableHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import { tableStagger } from '@/shared/designs/animations/stagger';

export interface Props {
    table: Table<DashboardExpiringItemView>;
    searchQuery: string;
    onSearchChange: (value: string) => void;
    pageInfo: PageInfo;
    onPageChange: (page: number) => void;
}

export const ExpiringItemsCard = ({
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
                <div className="flex items-center gap-3">
                    <AlertTriangle size={20} className="text-amber-500" strokeWidth={2.5} />
                    <Typography variant="label">期限間近の食材</Typography>
                    {rows.length > 0 && (
                        <Badge intent="warning" size="md">{rows.length}</Badge>
                    )}
                </div>
                <SearchInput
                    value={searchQuery}
                    onChange={onSearchChange}
                    placeholder="食材名・保管場所で検索..."
                    className="w-72"
                />
            </div>

            <div className="rounded-xl border border-gray-200/60 bg-white shadow-sm overflow-hidden">
                {rows.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 px-8">
                        <div className="rounded-xl bg-emerald-50 p-4 mb-3">
                            <ShieldCheck size={28} className="text-emerald-500" strokeWidth={1.5} />
                        </div>
                        <Typography variant="label" intent="muted">
                            期限間近の食材はありません
                        </Typography>
                        <Typography variant="caption" intent="muted" unstableClassName="mt-0.5">
                            すべての食材は期限内です
                        </Typography>
                    </div>
                ) : (
                    <motion.div
                        variants={tableStagger}
                        initial="initial"
                        animate="animate"
                    >
                        <div className="grid grid-cols-[1fr_7rem_8rem] items-center gap-5 px-7 py-3.5 bg-gray-50/80 border-b border-gray-100">
                            <Typography variant="caption" intent="muted">食材 / 保管場所</Typography>
                            <Typography variant="caption" intent="muted" align="end">残日数</Typography>
                            <div className="text-right">
                                {headerGroups[0] && (
                                    <SortableHeader
                                        column={headerGroups[0].headers[3].column}
                                        label="賞味期限"
                                        className="justify-end"
                                    />
                                )}
                            </div>
                        </div>

                        {rows.map((row) => {
                            const item = row.original;
                            const isDanger = item.daysRemaining <= 1;

                            return (
                                <motion.div
                                    key={row.id}
                                    variants={fadeUp}
                                    transition={transitionFast}
                                    className={`
                                        grid grid-cols-[1fr_7rem_8rem] items-center gap-5
                                        pl-0 pr-8 py-5
                                        border-b last:border-b-0 border-gray-100/60
                                        transition-colors hover:bg-gray-50/60
                                    `}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className={`w-0.5 self-stretch rounded-full shrink-0 ${isDanger ? 'bg-rose-400' : 'bg-amber-400'}`} />
                                        <div className="min-w-0 py-0.5">
                                            <Typography variant="label" unstableClassName="truncate block">
                                                {item.foodName}
                                            </Typography>
                                            <Typography variant="caption" intent="muted" unstableClassName="truncate block">
                                                {item.containerName}
                                            </Typography>
                                        </div>
                                    </div>

                                    <div className="flex justify-end">
                                        <Badge intent={isDanger ? 'danger' : 'warning'} size="sm">
                                            {isDanger ? '残1日以下' : `あと${item.daysRemaining}日`}
                                        </Badge>
                                    </div>

                                    <Typography
                                        variant="caption"
                                        intent="muted"
                                        align="end"
                                        unstableClassName="tabular-nums"
                                    >
                                        {item.expiredAt}
                                    </Typography>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}
            </div>

            <Pagination pageInfo={pageInfo} onPageChange={onPageChange} />
        </section>
    );
};
