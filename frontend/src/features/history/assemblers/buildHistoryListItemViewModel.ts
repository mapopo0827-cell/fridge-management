import type { InventoryHistoryResponse } from '@/__generated__/model';
import type { HistoryListItem } from '@/features/history/view-models/HistoryListItem';
import { EVENT_TYPE_MAP } from '@/shared/presentation/inventory/eventType';
import { formatJapaneseDate } from '@/shared/utils/format';

export const buildHistoryListItemViewModel = (
    histories: InventoryHistoryResponse[],
): HistoryListItem[] => {
    return histories.map((h) => {
        const badge = EVENT_TYPE_MAP[h.eventType];
        return {
            id: h.id,
            eventTypeLabel: badge.label,
            eventTypeColor: badge.badgeClass,
            payload: h.payload as Record<string, unknown>,
            operatedBy: h.operatedBy,
            createdAt: formatJapaneseDate(h.createdAt),
        };
    });
};
