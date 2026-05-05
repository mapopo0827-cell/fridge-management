import type { InventoryResponse } from '@/__generated__/model';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';
import type { InventoryPageView } from '@/features/inventory/view-models/InventoryPageView';
import { CONTAINER_TYPE_VIEW_MAP } from '@/shared/presentation/container/containerType';
import { calcDaysUntilExpiry } from '@/shared/utils/date';
import { resolveExpiryStatus } from '@/shared/presentation/inventory/expiryStatus';
import { formatJapaneseDate } from '@/shared/utils/format';

export const buildInventoryListView = (
    inventories: InventoryResponse[],
): InventoryListItem[] => {
    return inventories.map((inv) => {
        const containerBadge = inv.container
            ? CONTAINER_TYPE_VIEW_MAP[inv.container.type]
            : { label: '-', badgeClass: '' };

        const daysUntilExpiry = calcDaysUntilExpiry(inv.expiredAt);

        return {
            id: inv.id,
            foodName: inv.food?.name ?? '-',
            foodCategory: inv.food?.categoryName ?? '未分類',
            containerId: inv.containerId,
            containerName: inv.container?.name ?? '-',
            containerTypeLabel: containerBadge.label,
            containerTypeColor: containerBadge.badgeClass,
            quantity: String(inv.quantity),
            quantityRaw: inv.quantity,
            expiredAt: formatJapaneseDate(inv.expiredAt),
            expiredAtRaw: inv.expiredAt ?? null,
            daysUntilExpiry,
            expiryStatus: resolveExpiryStatus(daysUntilExpiry),
        };
    });
};

export const buildInventoryPageViewModel = (
    inventories: InventoryResponse[],
): InventoryPageView => {
    const list = buildInventoryListView(inventories);

    const expiringCount = list.filter((i) => i.expiryStatus === 'warning').length;
    const expiredCount = list.filter((i) => i.expiryStatus === 'danger').length;

    return {
        inventories: list,
        totalCount: list.length,
        expiringCount,
        expiredCount,
    };
};
