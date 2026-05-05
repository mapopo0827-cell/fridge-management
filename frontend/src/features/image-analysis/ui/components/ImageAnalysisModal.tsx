'use client';

import { useCallback, useEffect, useRef } from 'react';
import { Camera, Upload, AlertCircle, RotateCcw } from 'lucide-react';
import { useImageAnalysis } from '@/features/image-analysis/hooks/useImageAnalysis';
import {
    imageAnalysisStore,
    selectImageAnalysisResultModalOpen,
} from '@/features/image-analysis/store/imageAnalysisStore';
import { FormModal, Button, Spinner, Typography } from '@/shared/components';

const ACCEPT_TYPES = 'image/jpeg,image/jpg,image/png,image/gif,image/webp';
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export const ImageAnalysisModal = ({ isOpen, onClose }: Props) => {
    const { state, uploadImage, reset, isPending } = useImageAnalysis();
    const isResultModalOpen = imageAnalysisStore(selectImageAnalysisResultModalOpen);

    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && isResultModalOpen && state.phase === 'done') {
            onClose();
        }
    }, [isOpen, isResultModalOpen, onClose, state.phase]);

    const handleFileChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const file = e.target.files?.[0];
            if (!file) return;

            if (file.size > MAX_FILE_SIZE) {
                alert('画像サイズは5MB以下にしてください');
                return;
            }

            uploadImage(file);
        },
        [uploadImage],
    );

    const handleSelectFile = useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    const handleClose = useCallback(() => {
        reset();
        onClose();
    }, [reset, onClose]);

    return (
        <FormModal isOpen={isOpen} onClose={handleClose} title="画像で追加">
            <div className="space-y-6">
                {state.phase === 'idle' && (
                    <div className="flex flex-col items-center gap-4 py-8">
                        <div className="rounded-full bg-blue-50 p-4">
                            <Camera size={32} className="text-blue-500" />
                        </div>
                        <Typography variant="body" intent="muted">
                            食材の画像をアップロードしてください
                        </Typography>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept={ACCEPT_TYPES}
                            onChange={handleFileChange}
                            className="hidden"
                        />
                        <Button
                            variant="solid"
                            intent="primary"
                            size="md"
                            icon={<Upload />}
                            onClick={handleSelectFile}
                        >
                            画像を選択
                        </Button>
                    </div>
                )}

                {(state.phase === 'uploading' || state.phase === 'polling') && (
                    <div className="flex flex-col items-center gap-4 py-8">
                        <Spinner size="lg" />
                        <Typography variant="body" intent="muted">
                            {isPending || state.phase === 'uploading'
                                ? 'アップロード中...'
                                : '解析中...'}
                        </Typography>
                    </div>
                )}

                {state.phase === 'failed' && (
                    <div className="flex flex-col items-center gap-4 py-8">
                        <div className="rounded-full bg-red-50 p-4">
                            <AlertCircle size={32} className="text-red-500" />
                        </div>
                        <Typography variant="body" intent="muted">
                            解析に失敗しました
                        </Typography>
                        <Button
                            variant="outline"
                            intent="primary"
                            size="md"
                            icon={<RotateCcw />}
                            onClick={reset}
                        >
                            もう一度試す
                        </Button>
                    </div>
                )}

            </div>
        </FormModal>
    );
};
