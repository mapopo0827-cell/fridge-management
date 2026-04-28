'use client';

import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Inbox } from 'lucide-react';
import { Typography } from '@/shared/components/Typography';
import { Button, type Props as ButtonComponentProps } from '@/shared/components/buttons/Button';
import { scaleIn } from '@/shared/designs/animations/presets';
import { transitionNormal } from '@/shared/designs/animations/transitions';

export interface Props {
    icon?: LucideIcon;
    title: string;
    description?: string;
    action?: {
        label: string;
        onClick: () => void;
    } & Pick<ButtonComponentProps, 'intent' | 'variant'>;
}

export const EmptyState = ({
    icon: Icon = Inbox,
    title,
    description,
    action,
}: Props) => {
    return (
        <motion.div
            variants={scaleIn}
            initial="initial"
            animate="animate"
            transition={transitionNormal}
            className="flex flex-col items-center justify-center py-20 px-8"
        >
            <div className="mb-5 rounded-2xl bg-linear-to-br from-gray-50 to-gray-100 p-6 shadow-sm">
                <Icon size={36} className="text-gray-400" strokeWidth={1.5} />
            </div>
            <Typography variant="label" intent="muted" unstableClassName="mb-1.5">
                {title}
            </Typography>
            {description && (
                <Typography variant="caption" intent="muted" unstableClassName="max-w-xs text-center">
                    {description}
                </Typography>
            )}
            {action && (
                <Button
                    variant={action.variant ?? 'solid'}
                    intent={action.intent ?? 'primary'}
                    size="sm"
                    onClick={action.onClick}
                    unstableClassName="mt-5"
                >
                    {action.label}
                </Button>
            )}
        </motion.div>
    );
};
