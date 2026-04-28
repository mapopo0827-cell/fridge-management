'use client';

import { Package, Archive, AlertTriangle, XCircle } from 'lucide-react';
import type { DashboardStatsView } from '@/features/dashboard/view-models/DashboardStatsView';
import { StatsCard } from '@/shared/components/stats/StatsCard';

export interface Props {
    view: DashboardStatsView;
}

export const DashboardStatsCard = ({ view }: Props) => {
    const items = [
        {
            label: '総在庫数',
            value: view.totalInventories,
            icon: Package,
            intent: 'default' as const,
        },
        {
            label: '保管場所',
            value: view.containerCount,
            icon: Archive,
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
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item) => (
                <StatsCard
                    key={item.label}
                    label={item.label}
                    value={item.value}
                    icon={item.icon}
                    intent={item.intent}
                    cardClassName="transition-shadow duration-200 hover:shadow-md"
                    headerClassName="mb-6"
                    valueClassName="text-[42px] tracking-tight"
                />
            ))}
        </div>
    );
};
