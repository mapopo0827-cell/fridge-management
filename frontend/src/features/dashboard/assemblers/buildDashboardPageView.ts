import type { InventoryResponse, PageInfo } from '@/__generated__/model';
import type { DashboardExpiringItemView } from '@/features/dashboard/view-models/DashboardExpiringItemView';
import type { DashboardPageView } from '@/features/dashboard/view-models/DashboardPageView';
import { calcDaysUntilExpiry } from '@/shared/utils/date';
import { formatJapaneseDate } from '@/shared/utils/format';

export const buildDashboardPageView = (
    inventories: InventoryResponse[],
    pageInfo: PageInfo,
): DashboardPageView => {
    const expiringItems: DashboardExpiringItemView[] = [];
    let expiredCount = 0;
    const containerIds = new Set<string>();

    for (const inv of inventories) {
        containerIds.add(inv.containerId);
        const days = calcDaysUntilExpiry(inv.expiredAt);
        if (days !== null && days < 0) {
            expiredCount++;
        }
        if (days !== null && days >= 0 && days <= 3) {
            expiringItems.push({
                id: inv.id,
                foodName: inv.food?.name ?? '-',
                containerName: inv.container?.name ?? '-',
                expiredAt: formatJapaneseDate(inv.expiredAt!),
                daysRemaining: days,
            });
        }
    }

    expiringItems.sort((a, b) => a.daysRemaining - b.daysRemaining);

    return {
        stats: {
            totalInventories: pageInfo.totalItems,
            expiringCount: expiringItems.length,
            expiredCount,
            containerCount: containerIds.size,
        },
        expiringItems,
        pageInfo,
    };
};
