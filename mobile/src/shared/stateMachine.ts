import type { AnalysisJobStatus } from './types';

/**
 * 画像解析ジョブの状態遷移定義（唯一のドメインソース）
 * バックエンドの状態遷移を忠実に反映する。フロントで再計算しない。
 */

/** 状態遷移マップ: 各状態から遷移可能な次の状態 */
export const ANALYSIS_STATUS_TRANSITIONS: Record<AnalysisJobStatus, readonly AnalysisJobStatus[]> = {
    created: ['uploading'],
    uploading: ['processing', 'failed'],
    processing: ['ai_completed', 'failed'],
    ai_completed: ['awaiting_confirmation', 'failed'],
    awaiting_confirmation: ['confirmed', 'failed'],
    confirmed: [],
    failed: [],
} as const;

/** ポーリング中（まだ結果が出ていない）状態 */
export const POLLING_STATUSES: readonly AnalysisJobStatus[] = [
    'created',
    'uploading',
    'processing',
] as const;

/** AI解析完了（確認画面へ遷移可能）状態 */
export const COMPLETED_STATUSES: readonly AnalysisJobStatus[] = [
    'ai_completed',
] as const;

/** 終端状態 */
export const TERMINAL_STATUSES: readonly AnalysisJobStatus[] = [
    'confirmed',
    'failed',
] as const;

/** ステータスがポーリング継続すべきかを判定 */
export function isPollingStatus(status: AnalysisJobStatus): boolean {
    return (POLLING_STATUSES as readonly string[]).includes(status);
}

/** ステータスがAI完了かを判定 */
export function isCompletedStatus(status: AnalysisJobStatus): boolean {
    return (COMPLETED_STATUSES as readonly string[]).includes(status);
}

/** ステータスが失敗かを判定 */
export function isFailedStatus(status: AnalysisJobStatus): boolean {
    return status === 'failed';
}
