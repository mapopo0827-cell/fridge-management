'use client';

import { Camera } from 'lucide-react';
import { useInventoryModal } from '@/features/inventory/hooks/useInventoryModal';
import { ImageAnalysisModal } from '@/features/image-analysis/ui/components/ImageAnalysisModal';
import { ImageAnalysisResultModal } from '@/features/image-analysis/ui/components/ImageAnalysisResultModal';
import { Button } from '@/shared/components';

export const InventoryAddButton = () => {
    const modal = useInventoryModal();

    return (
        <>
            <Button variant="solid" intent="primary" size="sm" icon={<Camera />} onClick={modal.openCreate}>
                画像で追加
            </Button>

            <ImageAnalysisModal
                isOpen={modal.open}
                onClose={modal.close}
            />
            <ImageAnalysisResultModal />
        </>
    );
};
