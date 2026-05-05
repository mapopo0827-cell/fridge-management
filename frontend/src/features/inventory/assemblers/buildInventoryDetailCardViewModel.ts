import type { InventoryResponse } from '@/__generated__/model';
import type { InventoryDetailCardView } from '@/features/inventory/view-models/InventoryDetailCardView';
import { CONTAINER_TYPE_VIEW_MAP } from '@/shared/presentation/container/containerType';
import { formatJapaneseDate } from '@/shared/utils/format';

export const buildInventoryDetailCardViewModel = (
    inv: InventoryResponse,
): InventoryDetailCardView => {
    const containerBadge = inv.container
        ? CONTAINER_TYPE_VIEW_MAP[inv.container.type]
        : { label: '-', badgeClass: '' };

    return {
        id: inv.id,
        foodName: inv.food?.name ?? '-',
        foodCategory: inv.food?.categoryName ?? '未分類',
        containerName: inv.container?.name ?? '-',
        containerTypeLabel: containerBadge.label,
        containerTypeColor: containerBadge.badgeClass,
        quantity: inv.quantity,
        expiredAt: formatJapaneseDate(inv.expiredAt),
        expiredAtRaw: inv.expiredAt ?? null,
        createdAt: formatJapaneseDate(inv.createdAt),
        updatedAt: formatJapaneseDate(inv.updatedAt),
    };
};
