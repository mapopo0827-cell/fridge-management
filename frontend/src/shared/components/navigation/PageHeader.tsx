'use client';

import { motion } from 'framer-motion';
import { Archive, ClipboardList, History, LayoutDashboard, Package } from 'lucide-react';
import type { ReactNode } from 'react';
import { Typography } from '@/shared/components/Typography';
import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';

const iconMap = {
    archive: Archive,
    clipboardList: ClipboardList,
    history: History,
    layoutDashboard: LayoutDashboard,
    package: Package,
} as const;

export type PageHeaderIconName = keyof typeof iconMap;

export interface Props {
    title: string;
    description?: string;
    iconName?: PageHeaderIconName;
    actions?: ReactNode;
}

export const PageHeader = ({ title, description, iconName, actions }: Props) => {
    const Icon = iconName ? iconMap[iconName] : undefined;

    return (
        <motion.div
            variants={fadeUp}
            initial="initial"
            animate="animate"
            transition={transitionFast}
            className="flex items-center justify-between gap-4"
        >
            <div className="flex items-center gap-4 min-w-0">
                {Icon && (
                    <div className="rounded-lg bg-gray-900 p-3 text-white shrink-0">
                        <Icon size={24} strokeWidth={2} />
                    </div>
                )}
                <div className="min-w-0">
                    <Typography variant="h3" unstableClassName="truncate">
                        {title}
                    </Typography>
                    {description && (
                        <Typography variant="caption" intent="muted" unstableClassName="mt-1.5">
                            {description}
                        </Typography>
                    )}
                </div>
            </div>
            {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
        </motion.div>
    );
};
