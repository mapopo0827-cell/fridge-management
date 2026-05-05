'use client';

import { motion } from 'framer-motion';
import { Archive } from 'lucide-react';
import type { Table } from '@tanstack/react-table';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import { Typography, Badge, Button, EmptyState, SortableHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import { tableStagger } from '@/shared/designs/animations/stagger';
import { ContainerType } from '@/__generated__/model/containerType';
import { useSafeRowDoubleClick } from '@/shared/hooks/useSafeRowDoubleClick';

export interface Props {
    onEdit: (container: ContainerListItem) => void;
    onDelete: (id: string) => void;
    table: Table<ContainerListItem>;
}

export const CONTAINER_ICON_BG: Record<ContainerType, string> = {
    fridge: 'bg-blue-50',
    freezer: 'bg-indigo-50',
    room: 'bg-yellow-50',
};

export const CONTAINER_ICON_COLOR: Record<ContainerType, string> = {
    fridge: 'text-blue-500',
    freezer: 'text-indigo-500',
    room: 'text-yellow-500',
};

export const ContainerListCard = ({ onEdit, onDelete, table }: Props) => {
    const headerGroups = table.getHeaderGroups();
    const rows = table.getRowModel().rows;

    const handleRowDoubleClick = useSafeRowDoubleClick<ContainerListItem>({
        onDoubleClick: onEdit,
    });

    return (
        <div className="rounded-xl border border-gray-200/60 bg-white shadow-sm overflow-hidden">
            {rows.length === 0 ? (
                <EmptyState
                    icon={Archive}
                    title="保管場所が登録されていません"
                    description="冷蔵庫や冷凍庫を登録しましょう"
                />
            ) : (
                <motion.div
                    variants={tableStagger}
                    initial="initial"
                    animate="animate"

                >
                    {/* ヘッダ行 */}
                    <div className="grid grid-cols-[1fr_auto_auto] items-center gap-5 px-8 py-3.5 bg-gray-50/80 border-b border-gray-100">
                        {headerGroups[0] && (
                            <>
                                <SortableHeader
                                    column={headerGroups[0].headers[0].column}
                                    label="名称"
                                />
                                <SortableHeader
                                    column={headerGroups[0].headers[1].column}
                                    label="種別"
                                    className="w-28"
                                />
                            </>
                        )}
                        <div className="w-36" />
                    </div>

                    {rows.map((row) => {
                        const container = row.original;
                        const bgClass = CONTAINER_ICON_BG[container.type];
                        const iconClass = CONTAINER_ICON_COLOR[container.type];

                        return (
                            <motion.div
                                key={row.id}
                                variants={fadeUp}
                                transition={transitionFast}
                                onDoubleClick={(e) => handleRowDoubleClick(container, e)}
                                className="group grid grid-cols-[1fr_auto_auto] items-center gap-5 px-8 py-5 border-b last:border-b-0 border-gray-100/60 transition-colors hover:bg-gray-50/50"
                            >
                                {/* 名称 + アイコン */}
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className={`rounded-lg p-3 shrink-0 ${bgClass}`}>
                                        <Archive size={20} className={iconClass} strokeWidth={2} />
                                    </div>
                                    <Typography variant="label" unstableClassName="truncate">
                                        {container.name}
                                    </Typography>
                                </div>

                                {/* 種別バッジ */}
                                <div className="w-28">
                                    <Badge
                                        intent={container.type === 'fridge' ? 'primary' : container.type === 'freezer' ? 'success' : 'default'}
                                        size="sm"
                                    >
                                        {container.typeLabel}
                                    </Badge>
                                </div>

                                {/* 操作 */}
                                <div className="w-36 flex justify-end gap-1.5">
                                    <Button
                                        variant="ghost"
                                        intent="edit"
                                        size="sm"
                                        withIntentIcon
                                        onClick={() => onEdit(container)}
                                        unstableClassName="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    >
                                        編集
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        intent="danger"
                                        size="sm"
                                        withIntentIcon
                                        onClick={() => onDelete(container.id)}
                                        unstableClassName="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    >
                                        削除
                                    </Button>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            )}
        </div>
    );
};
