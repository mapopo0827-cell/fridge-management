'use client';

import { motion } from 'framer-motion';
import { Package, Plus } from 'lucide-react';
import type { Table } from '@tanstack/react-table';
import { Typography, Badge, Button, EmptyState, SortableHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import { tableStagger } from '@/shared/designs/animations/stagger';
import { useSafeRowDoubleClick } from '@/shared/hooks/useSafeRowDoubleClick';

export interface Props {
    onEdit: (food: FoodListItem) => void;
    onDelete: (id: string) => void;
    onAddInventory: (id: string) => void;
    table: Table<FoodListItem>;
}

export const FoodListCard = ({ onEdit, onDelete, onAddInventory, table }: Props) => {
    const headerGroups = table.getHeaderGroups();
    const rows = table.getRowModel().rows;

    const handleRowDoubleClick = useSafeRowDoubleClick<FoodListItem>({
        onDoubleClick: onEdit,
    });

    return (
        <div className="rounded-xl border border-gray-200/60 bg-white shadow-sm overflow-hidden">
            {rows.length === 0 ? (
                <EmptyState
                    icon={Package}
                    title="食材が登録されていません"
                    description="食材を追加して管理を始めましょう"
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
                                    label="カテゴリ"
                                    className="w-32"
                                />
                            </>
                        )}
                        <div className="w-60" />
                    </div>

                    {rows.map((row) => {
                        const food = row.original;

                        return (
                            <motion.div
                                key={row.id}
                                variants={fadeUp}
                                transition={transitionFast}
                                onDoubleClick={(e) => handleRowDoubleClick(food, e)}
                                className="group grid grid-cols-[1fr_auto_auto] items-center gap-5 px-8 py-5 border-b last:border-b-0 border-gray-100/60 transition-colors hover:bg-gray-50/50"
                            >
                                {/* 名称 + アイコン */}
                                <div className="flex items-center gap-3.5 min-w-0">
                                    <div className="rounded-lg bg-gray-50 p-3 shrink-0">
                                        <Package size={20} className="text-gray-400" strokeWidth={2} />
                                    </div>
                                    <Typography variant="label" unstableClassName="truncate">
                                        {food.name}
                                    </Typography>
                                </div>

                                {/* カテゴリ */}
                                <div className="w-32">
                                    <Badge intent="outline" size="sm">
                                        {food.categoryName}
                                    </Badge>
                                </div>

                                {/* 操作（hover で表示） */}
                                <div className="flex w-60 justify-end gap-1.5">
                                    <Button
                                        variant="ghost"
                                        intent="edit"
                                        size="sm"
                                        withIntentIcon
                                        onClick={() => onEdit(food)}
                                        unstableClassName="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    >
                                        編集
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        intent="danger"
                                        size="sm"
                                        withIntentIcon
                                        onClick={() => onDelete(food.id)}
                                        unstableClassName="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    >
                                        削除
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        intent="secondary"
                                        size="sm"
                                        icon={<Plus />}
                                        onClick={() => onAddInventory(food.id)}
                                        unstableClassName="opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    >
                                        在庫追加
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
