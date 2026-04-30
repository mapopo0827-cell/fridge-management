'use client';

import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import type { PageInfo } from '@/__generated__/model';
import { useFoodPage } from '@/features/food/hooks/useFoodPage';
import { FoodFormModal } from '@/features/food/ui/components/FoodFormModal';
import { FoodTableView } from '@/features/food/ui/components/FoodTableView';
import type { FoodListItem } from '@/features/food/view-models/FoodListItem';
import type { CategorySelectOption } from '@/shared/components/CategorySelect';
import { Button, PageHeader } from '@/shared/components';
import { tableStagger } from '@/shared/designs/animations/stagger';

interface Props {
    foods: FoodListItem[];
    categories: CategorySelectOption[];
    containers: CategorySelectOption[];
    pageInfo: PageInfo;
}

export const FoodPageView = ({ foods, categories, containers, pageInfo }: Props) => {
    const { table, modal, actions, selectedContainerId } = useFoodPage({ foods, pageInfo, containers });

    return (
        <motion.div variants={tableStagger} initial="initial" animate="animate">
            <div className="space-y-10">
                <PageHeader
                    iconName="package"
                    title="食材管理"
                    description={`${pageInfo.totalItems}件の食材`}
                    actions={(
                        <Button variant="solid" intent="primary" size="sm" onClick={actions.openCreate}>
                            <Plus size={16} className="mr-1.5" />
                            追加
                        </Button>
                    )}
                />

                <FoodTableView
                    table={table.table}
                    onEdit={actions.openEdit}
                    onDelete={actions.deleteFood}
                    onAddInventory={actions.addInventory}
                    containerOptions={containers}
                    selectedContainerId={selectedContainerId}
                    onContainerChange={actions.setSelectedContainerId}
                    searchQuery={table.searchQuery}
                    onSearchChange={table.onSearchChange}
                    pageInfo={pageInfo}
                    onPageChange={table.onPageChange}
                />
            </div>

            <FoodFormModal
                open={modal.open}
                onClose={modal.close}
                defaultValues={modal.defaultValues}
                categoryOptions={categories}
                onSubmit={actions.handleSubmit}
            />
        </motion.div>
    );
};