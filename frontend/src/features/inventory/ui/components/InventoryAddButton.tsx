'use client';

import { Camera } from 'lucide-react';
import { useInventoryModal } from '@/features/inventory/hooks/useInventoryModal';
import { ImageAnalysisModal } from '@/features/image-analysis/ui/components/ImageAnalysisModal/ImageAnalysisModal';
import { ImageAnalysisResultModal } from '@/features/image-analysis/components/ImageAnalysisResultModal';
import { Button } from '@/shared/components';

export const InventoryAddButton = () => {
    const modal = useInventoryModal();

    return (
        <>
            <Button variant="solid" intent="primary" size="sm" onClick={modal.openCreate}>
                <Camera size={16} className="mr-1.5" />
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
