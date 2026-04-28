'use client';

import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { InventoryDetailCardView } from '@/features/inventory/view-models/InventoryDetailCardView';
import { useInventoryCommands } from '@/features/inventory/hooks/useInventoryCommands';
import { PageHeader, Typography, Badge, Button } from '@/shared/components';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import { AppRoutePath } from '@/config/routes';
import { tableStagger } from '@/shared/designs/animations/stagger';

interface Props {
    inventory: InventoryDetailCardView;
}

export const InventoryDetailView = ({ inventory }: Props) => {
    const { consume, expire, discard, isPending } = useInventoryCommands();

    return (
        <motion.div
            variants={tableStagger}
            initial="initial"
            animate="animate"
            className="space-y-6"
        >
            <motion.div variants={fadeUp} transition={transitionFast}>
                {/* // TODO:リンクを共通化 */}
                <Link
                    href={AppRoutePath.Inventories}
                    className="inline-flex items-center gap-2 text-[15px] text-gray-500 transition-colors hover:text-gray-700"
                >
                    <ArrowLeft size={16} />
                    在庫一覧に戻る
                </Link>
            </motion.div>

            <PageHeader
                iconName="clipboardList"
                title={inventory.foodName}
                description={`カテゴリ: ${inventory.foodCategory}`}
            />

            <motion.div variants={fadeUp} transition={transitionFast}>
                <div className="overflow-hidden rounded-xl border border-gray-200/60 bg-white shadow-sm">
                    <div className="divide-y divide-gray-100">
                        <DetailRow label="保管場所">
                            <div className="flex items-center gap-2.5">
                                <Badge size="sm">{inventory.containerTypeLabel}</Badge>
                                <Typography variant="label">{inventory.containerName}</Typography>
                            </div>
                        </DetailRow>
                        <DetailRow label="数量">
                            <Typography variant="label" unstableClassName="tabular-nums">
                                {inventory.quantity}
                            </Typography>
                        </DetailRow>
                        <DetailRow label="賞味期限">
                            <Typography variant="label" unstableClassName="tabular-nums">
                                {inventory.expiredAt ?? '未設定'}
                            </Typography>
                        </DetailRow>
                        {inventory.lotNo && (
                            <DetailRow label="ロット番号">
                                <Typography variant="small" unstableClassName="font-mono tabular-nums">
                                    {inventory.lotNo}
                                </Typography>
                            </DetailRow>
                        )}
                        <DetailRow label="登録日時">
                            <Typography variant="small" intent="muted" unstableClassName="tabular-nums">
                                {inventory.createdAt}
                            </Typography>
                        </DetailRow>
                        <DetailRow label="更新日時">
                            <Typography variant="small" intent="muted" unstableClassName="tabular-nums">
                                {inventory.updatedAt}
                            </Typography>
                        </DetailRow>
                    </div>
                </div>
            </motion.div>

            {inventory.quantity > 0 && (
                <motion.div variants={fadeUp} transition={transitionFast}>
                    <section className="space-y-4">
                        <Typography variant="caption" intent="muted" unstableClassName="pl-1">
                            在庫操作
                        </Typography>
                        <div className="flex items-center gap-3.5">
                            <Button
                                variant="outline"
                                intent="primary"
                                size="sm"
                                disabled={isPending}
                                onClick={() => consume(inventory.id, 1)}
                            >
                                1つ消費
                            </Button>
                            <Button
                                variant="outline"
                                intent="warning"
                                size="sm"
                                disabled={isPending}
                                onClick={() => expire(inventory.id)}
                            >
                                期限切れ
                            </Button>
                            <Button
                                variant="outline"
                                intent="danger"
                                size="sm"
                                disabled={isPending}
                                onClick={() => discard(inventory.id)}
                            >
                                廃棄
                            </Button>
                        </div>
                    </section>
                </motion.div>
            )}

            <motion.div variants={fadeUp} transition={transitionFast}>
                <Link
                    href={`${AppRoutePath.Inventories}/${inventory.id}/histories`}
                    className="inline-flex items-center gap-2 text-[15px] font-medium text-blue-600 transition-colors hover:text-blue-700"
                >
                    操作履歴を見る →
                </Link>
            </motion.div>
        </motion.div>
    );
};

const DetailRow = ({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) => {
    return (
        <div className="grid grid-cols-[11rem_1fr] items-center px-7 py-5">
            <Typography variant="caption" intent="muted">
                {label}
            </Typography>
            <div>{children}</div>
        </div>
    );
};