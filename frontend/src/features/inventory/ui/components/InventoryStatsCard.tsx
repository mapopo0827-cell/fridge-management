'use client';

import { ClipboardList, AlertTriangle, XCircle } from 'lucide-react';
import { StatsCard } from '@/shared/components/stats/StatsCard';

export interface InventoryStatsCardView {
    totalCount: number;
    expiringCount: number;
    expiredCount: number;
}

export interface Props {
    view: InventoryStatsCardView;
}

export const InventoryStatsCard = ({ view }: Props) => {
    const items = [
        {
            label: '在庫数',
            value: view.totalCount,
            icon: ClipboardList,
            intent: 'default' as const,
        },
        {
            label: '期限間近',
            value: view.expiringCount,
            icon: AlertTriangle,
            intent: 'warning' as const,
        },
        {
            label: '期限切れ',
            value: view.expiredCount,
            icon: XCircle,
            intent: 'danger' as const,
        },
    ];

    return (
        <div className="grid grid-cols-3 gap-6">
            {items.map((item) => (
                <StatsCard
                    key={item.label}
                    label={item.label}
                    value={item.value}
                    icon={item.icon}
                    intent={item.intent}
                    headerClassName="mb-5"
                    valueClassName="text-4xl"
                />
            ))}
        </div>
    );
};