import type { PageInfo } from '@/__generated__/model';
import type { DashboardExpiringItemView } from '@/features/dashboard/view-models/DashboardExpiringItemView';
import type { DashboardStatsView } from '@/features/dashboard/view-models/DashboardStatsView';

export interface DashboardPageView {
    stats: DashboardStatsView;
    expiringItems: DashboardExpiringItemView[];
    pageInfo: PageInfo;
}
