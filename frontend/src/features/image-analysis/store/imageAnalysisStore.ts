import { create } from 'zustand';
import { type AnalysisCandidateItem } from '@/features/image-analysis/server/imageAnalysisAction';
import type { ActionResult } from '@/shared/actions/type';

export type AnalysisState =
    | { phase: 'idle' }
    | { phase: 'uploading' }
    | { phase: 'polling'; id: string }
    | { phase: 'done'; items: AnalysisCandidateItem[] }
    | { phase: 'failed' };

interface ImageAnalysisStore {
    state: AnalysisState;
    actionResult: ActionResult | null;
    completedAt: number | null;
    completedAnalysisId: string | null;
    isResultModalOpen: boolean;
    resultItems: AnalysisCandidateItem[];
    setState: (state: AnalysisState) => void;
    setActionResult: (actionResult: ActionResult | null) => void;
    markCompleted: (analysisId: string) => void;
    setResultModalOpen: (isOpen: boolean) => void;
    setResultItems: (items: AnalysisCandidateItem[]) => void;
    resetCompletedEvent: () => void;
    reset: () => void;
}

export const imageAnalysisStore = create<ImageAnalysisStore>((set) => ({
    state: { phase: 'idle' },
    actionResult: null,
    completedAt: null,
    completedAnalysisId: null,
    isResultModalOpen: false,
    resultItems: [],
    setState: (state) => set({ state }),
    setActionResult: (actionResult) => set({ actionResult }),
    markCompleted: (analysisId) =>
        set({
            completedAt: Date.now(),
            completedAnalysisId: analysisId,
        }),
    setResultModalOpen: (isOpen) => set({ isResultModalOpen: isOpen }),
    setResultItems: (items) => set({ resultItems: items }),
    resetCompletedEvent: () =>
        set({
            completedAt: null,
            completedAnalysisId: null,
        }),
    reset: () => {
        set({
            state: { phase: 'idle' },
            actionResult: null,
            completedAt: null,
            completedAnalysisId: null,
            isResultModalOpen: false,
            resultItems: [],
        });
    },
}));

export const selectImageAnalysisState = (store: ImageAnalysisStore): AnalysisState => store.state;
export const selectImageAnalysisActionResult = (store: ImageAnalysisStore): ActionResult | null => store.actionResult;
export const selectImageAnalysisCompletedAt = (store: ImageAnalysisStore): number | null => store.completedAt;
export const selectImageAnalysisCompletedAnalysisId = (store: ImageAnalysisStore): string | null => store.completedAnalysisId;
export const selectImageAnalysisResultModalOpen = (store: ImageAnalysisStore): boolean => store.isResultModalOpen;
export const selectImageAnalysisResultItems = (store: ImageAnalysisStore): AnalysisCandidateItem[] => store.resultItems;