'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { PageInfo } from '@/__generated__/model';
import { useContainerPage } from '@/features/container/hooks/useContainerPage';
import { ContainerFormModal } from '@/features/container/ui/components/ContainerFormModal';
import { ContainerTableView } from '@/features/container/ui/components/ContainerTableView';
import type { ContainerListItem } from '@/features/container/view-models/ContainerListItem';
import { Button, PageHeader } from '@/shared/components';
import { tableStagger } from '@/shared/designs/animations/stagger';

interface Props {
    containers: ContainerListItem[];
    pageInfo: PageInfo;
}

export const ContainerPageView = ({ containers, pageInfo }: Props) => {
    const { table, modal, actions } = useContainerPage({ containers, pageInfo });

    return (
        <motion.div variants={tableStagger} initial="initial" animate="animate">
            <div className="space-y-10">
                <PageHeader
                    iconName="archive"
                    title="保管場所"
                    description={`${pageInfo.totalItems}件の保管場所`}
                    actions={(
                        <Button variant="solid" intent="primary" size="sm" onClick={actions.openCreate}>
                            <Plus size={16} className="mr-1.5" />
                            追加
                        </Button>
                    )}
                />

                <ContainerTableView
                    table={table.table}
                    onEdit={actions.openEdit}
                    onDelete={actions.deleteContainer}
                    searchQuery={table.searchQuery}
                    onSearchChange={table.onSearchChange}
                    pageInfo={pageInfo}
                    onPageChange={table.onPageChange}
                />
            </div>

            <ContainerFormModal
                open={modal.open}
                onClose={modal.close}
                defaultValues={modal.defaultValues}
                onSubmit={actions.handleSubmit}
            />
        </motion.div>
    );
};