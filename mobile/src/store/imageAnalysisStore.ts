import { create } from 'zustand';
import type { AnalysisResult, AnalysisResultItem } from '@/shared/types';

/**
 * 画像解析のUI状態を保持するストア
 * APIレスポンスをそのまま格納。ドメインロジック・状態再計算は行わない。
 */
interface ImageAnalysisState {
    /** 現在のジョブID */
    jobId: string | null;
    /** APIから受け取った解析結果（そのまま保持） */
    analysisResult: AnalysisResult | null;
    /** ユーザーが確認画面で編集中のアイテム（APIレスポンスのコピー） */
    editableItems: AnalysisResultItem[];
    /** UI操作用 */
    setJobId: (jobId: string) => void;
    setAnalysisResult: (result: AnalysisResult) => void;
    setEditableItems: (items: AnalysisResultItem[]) => void;
    updateEditableItem: (index: number, item: AnalysisResultItem) => void;
    removeEditableItem: (index: number) => void;
    reset: () => void;
}

export const useImageAnalysisStore = create<ImageAnalysisState>((set) => ({
    jobId: null,
    analysisResult: null,
    editableItems: [],
    setJobId: (jobId) => set({ jobId }),
    setAnalysisResult: (result) => set({ analysisResult: result }),
    setEditableItems: (items) => set({ editableItems: [...items] }),
    updateEditableItem: (index, item) =>
        set((state) => {
            const next = [...state.editableItems];
            next[index] = item;
            return { editableItems: next };
        }),
    removeEditableItem: (index) =>
        set((state) => ({
            editableItems: state.editableItems.filter((_, i) => i !== index),
        })),
    reset: () => set({ jobId: null, analysisResult: null, editableItems: [] }),
}));
