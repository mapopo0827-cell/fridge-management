'use client';

import { motion } from 'framer-motion';
import { ClipboardList, Check, Pencil } from 'lucide-react';
import Link from 'next/link';
import { Typography, Badge, Button, EmptyState, SortableHeader } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import { EXPIRY_STATUS_VIEW_MAP } from '@/shared/presentation/inventory/expiryStatus';
import { AppRoutePath } from '@/config/routes';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';
import type { Table } from '@tanstack/react-table';
import { tableStagger } from '@/shared/designs/animations/stagger';
import { useSafeRowDoubleClick } from '@/shared/hooks/useSafeRowDoubleClick';

export interface Props {
    onConsume: (id: string, quantity: number) => void;
    onDiscard: (id: string) => void;
    onExpire: (id: string) => void;
    onEdit: (item: InventoryListItem) => void;
    table: Table<InventoryListItem>;
}

export const InventoryListCard = ({ onConsume, onDiscard, onExpire, onEdit, table }: Props) => {
    const headerGroups = table.getHeaderGroups();
    const rows = table.getRowModel().rows;

    const handleRowDoubleClick = useSafeRowDoubleClick<InventoryListItem>({
        onDoubleClick: onEdit,
    });

    return (
        <div className="rounded-xl border border-gray-200/60 bg-white shadow-sm overflow-hidden">
            {rows.length === 0 ? (
                <EmptyState
                    icon={ClipboardList}
                    title="在庫が登録されていません"
                    description="食材を入庫して管理を始めましょう"
                />
            ) : (
                <div className="overflow-x-auto">
                    <motion.table
                        variants={tableStagger}
                        initial="initial"
                        animate="animate"
                        className="w-full text-left"
                    >
                        <thead>
                            <tr className="bg-gray-50/80 border-b border-gray-100">
                                {/* 2px 幅のステータスバー用余白 */}
                                <th className="w-0.5 p-0" />
                                <th className="px-7 py-4 font-normal">
                                    {headerGroups[0] && (
                                        <SortableHeader column={headerGroups[0].headers[0].column} label="食材" />
                                    )}
                                </th>
                                <th className="px-7 py-4 font-normal">
                                    {headerGroups[0] && (
                                        <SortableHeader column={headerGroups[0].headers[1].column} label="保管場所" />
                                    )}
                                </th>
                                <th className="px-7 py-4 font-normal text-right">
                                    {headerGroups[0] && (
                                        <SortableHeader column={headerGroups[0].headers[2].column} label="数量" />
                                    )}
                                </th>
                                <th className="px-7 py-4 font-normal">
                                    {headerGroups[0] && (
                                        <SortableHeader column={headerGroups[0].headers[3].column} label="賞味期限" />
                                    )}
                                </th>
                                <th className="px-7 py-4 font-normal">
                                    {headerGroups[0] && (
                                        <SortableHeader column={headerGroups[0].headers[4].column} label="状態" />
                                    )}
                                </th>
                                <th className="px-7 py-4 font-normal text-right">
                                    <Typography variant="caption" intent="muted">操作</Typography>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map((row) => {
                                const inv = row.original;

                                return (
                                    <motion.tr
                                        key={row.id}
                                        variants={fadeUp}
                                        transition={transitionFast}
                                        onDoubleClick={(e) => handleRowDoubleClick(inv, e)}
                                        className="group border-b border-gray-100/60 last:border-b-0 transition-colors hover:bg-gray-50/50"
                                    >
                                        {/* ステータスバー */}
                                        <td className="w-0.5 p-0">
                                            <div className={`w-0.5 h-full ${EXPIRY_STATUS_VIEW_MAP[inv.expiryStatus].barClass}`} />
                                        </td>

                                        {/* 食材名 + カテゴリ */}
                                        <td className="px-7 py-5">
                                            <Link
                                                href={`${AppRoutePath.Inventories}/${inv.id}`}
                                                className="hover:underline"
                                            >
                                                <Typography variant="label">{inv.foodName}</Typography>
                                            </Link>
                                            <Typography variant="caption" intent="muted">{inv.foodCategory}</Typography>
                                        </td>

                                        {/* 保管場所 */}
                                        <td className="px-7 py-5">
                                            <div className="flex items-center gap-2.5">
                                                <Badge size="sm">{inv.containerTypeLabel}</Badge>
                                                <Typography variant="caption">{inv.containerName}</Typography>
                                            </div>
                                        </td>

                                        {/* 数量 */}
                                        <td className="px-7 py-5 text-right">
                                            <Typography variant="label" unstableClassName="tabular-nums">
                                                {inv.quantity}
                                            </Typography>
                                        </td>

                                        {/* 賞味期限 */}
                                        <td className="px-7 py-5">
                                            <Typography variant="caption" unstableClassName="tabular-nums">
                                                {inv.expiredAt ?? '-'}
                                            </Typography>
                                        </td>

                                        {/* 状態バッジ */}
                                        <td className="px-7 py-5">
                                            <Badge intent={EXPIRY_STATUS_VIEW_MAP[inv.expiryStatus].intent} size="md">
                                                {EXPIRY_STATUS_VIEW_MAP[inv.expiryStatus].label}
                                            </Badge>
                                        </td>

                                        {/* 操作ボタン: hover で表示 */}
                                        <td className="px-7 py-5">
                                            <div className="flex justify-end gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                                                <Button
                                                    variant="ghost"
                                                    intent="primary"
                                                    size="sm"
                                                    icon={<Pencil />}
                                                    onClick={() => onEdit(inv)}
                                                >
                                                    編集
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    intent="delete"
                                                    size="sm"
                                                    icon={<Check />}
                                                    onClick={() => onConsume(inv.id, 1)}
                                                >
                                                    消費
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    intent="warning"
                                                    size="sm"
                                                    withIntentIcon
                                                    onClick={() => onExpire(inv.id)}
                                                >
                                                    期限切れ
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    intent="danger"
                                                    size="sm"
                                                    withIntentIcon
                                                    onClick={() => onDiscard(inv.id)}
                                                >
                                                    廃棄
                                                </Button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </motion.table>
                </div>
            )}
        </div>
    );
};
