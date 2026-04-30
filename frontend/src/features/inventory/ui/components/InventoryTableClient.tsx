'use client';

import type { PageInfo } from '@/__generated__/model';
import { useInventoryTable } from '@/features/inventory/hooks/useInventoryTable';
import { useInventoryModal } from '@/features/inventory/hooks/useInventoryModal';
import type { InventoryListItem } from '@/features/inventory/view-models/InventoryListItem';
import { InventoryTableView } from '@/features/inventory/ui/views/InventoryTableView';
import { InventoryEditModal } from '@/features/inventory/ui/components/InventoryEditModal';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';
import type { InventoryEditFormValues } from '@/features/inventory/ui/components/InventoryEditModal';

interface Props {
    inventories: InventoryListItem[];
    pageInfo: PageInfo;
    containerOptions: CategorySelectOption[];
}

export const InventoryTableClient = ({ inventories, pageInfo, containerOptions }: Props) => {
    const table = useInventoryTable({ inventories, pageInfo });
    const modal = useInventoryModal();

    const handleEdit = (item: InventoryListItem) => {
        modal.openEdit(item);
    };

    const handleEditSubmit = (id: string, data: InventoryEditFormValues) => {
        table.update(id, {
            containerId: data.containerId,
            quantity: data.quantity,
            expiredAt: data.expiredAt || undefined,
        });
    };

    return (
        <>
            <InventoryTableView
                table={table.table}
                onConsume={table.consume}
                onDiscard={table.discard}
                onExpire={table.expire}
                onEdit={handleEdit}
                searchQuery={table.searchQuery}
                onSearchChange={table.onSearchChange}
                pageInfo={pageInfo}
                onPageChange={table.onPageChange}
            />
            {modal.open && modal.target && (
                <InventoryEditModal
                    open={modal.open}
                    target={modal.target}
                    containerOptions={containerOptions}
                    onClose={modal.close}
                    onSubmit={handleEditSubmit}
                />
            )}
        </>
    );
};
