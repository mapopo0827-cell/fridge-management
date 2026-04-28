export interface HistoryListItem {
    id: string;
    eventTypeLabel: string;
    eventTypeColor: string;
    payload: Record<string, unknown>;
    operatedBy: string;
    createdAt: string;
}
