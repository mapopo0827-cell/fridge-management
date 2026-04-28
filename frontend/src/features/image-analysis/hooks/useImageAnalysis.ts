'use client';

import { useEffect, useTransition } from 'react';
import { toast as sonner } from 'sonner';
import { useActionErrorHandler } from '@/shared/hooks/useActionErrorHandler';
import {
    fetchAnalysisResultAction,
    uploadImageAction,
} from '@/features/image-analysis/server/imageAnalysisAction';
import {
    imageAnalysisStore,
    selectImageAnalysisActionResult,
    selectImageAnalysisState,
} from '@/features/image-analysis/store/imageAnalysisStore';

const POLLING_INTERVAL_MS = 2000;

// TODO: image-analysis自体要確認
export const useImageAnalysis = () => {
    const [isPending, startTransition] = useTransition();

    const state = imageAnalysisStore(selectImageAnalysisState);
    const actionResult = imageAnalysisStore(selectImageAnalysisActionResult);
    const setState = imageAnalysisStore((store) => store.setState);
    const setActionResult = imageAnalysisStore((store) => store.setActionResult);
    const markCompleted = imageAnalysisStore((store) => store.markCompleted);
    const setResultModalOpen = imageAnalysisStore((store) => store.setResultModalOpen);
    const setResultItems = imageAnalysisStore((store) => store.setResultItems);
    const resetStore = imageAnalysisStore((store) => store.reset);

    useActionErrorHandler(actionResult);

    useEffect(() => {
        if (state.phase !== 'polling') {
            return;
        }

        const pollingId = setInterval(async () => {
            const result = await fetchAnalysisResultAction(state.id);

            if (!result.ok) {
                setState({ phase: 'failed' });
                setActionResult(result);
                return;
            }

            const data = result.data;

            if (data.status === 'completed' && data.foods) {
                setState({ phase: 'done', items: data.foods });
                markCompleted(data.id);
                setResultItems(data.foods);
                setResultModalOpen(true);
                sonner.success('画像の解析が完了しました');
            } else if (data.status === 'failed') {
                setState({ phase: 'failed' });
                setActionResult({
                    ok: false,
                    messages: ['画像の解析に失敗しました'],
                });
            }
        }, POLLING_INTERVAL_MS);

        return () => {
            clearInterval(pollingId);
        };
    }, [state, setState, setActionResult, markCompleted, setResultItems, setResultModalOpen]);

    const uploadImage = (file: File) => {
        startTransition(async () => {
            setState({ phase: 'uploading' });
            setActionResult(null);
            setResultItems([]);
            setResultModalOpen(false);

            const formData = new FormData();
            formData.append('image', file);

            const result = await uploadImageAction(formData);

            if (!result.ok) {
                setState({ phase: 'failed' });
                setActionResult(result);
                return;
            }

            setState({ phase: 'polling', id: result.data.id });
        });
    };

    const reset = () => {
        resetStore();
    };

    return {
        state,
        uploadImage,
        reset,
        isPending,
    };
};
