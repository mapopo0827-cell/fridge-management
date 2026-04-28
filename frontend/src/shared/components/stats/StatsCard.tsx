'use client';

import { motion } from 'framer-motion';
import { type VariantProps } from 'class-variance-authority';
import type { LucideIcon } from 'lucide-react';
import { Typography } from '@/shared/components';
import {
    statsCardVariants,
    statsCardIconVariants,
    statsCardValueVariants,
} from '@/shared/designs/variants/stats';

import { fadeUp } from '@/shared/designs/animations/presets';
import { transitionFast } from '@/shared/designs/animations/transitions';
import { cn } from '@/shared/utils/style';

export interface Props
    extends VariantProps<typeof statsCardVariants> {
    label: string;
    value: number;
    icon: LucideIcon;
    cardClassName?: string;
    headerClassName?: string;
    valueClassName?: string;
}

export const StatsCard = ({
    label,
    value,
    icon: Icon,
    intent,
    cardClassName,
    headerClassName,
    valueClassName,
}: Props) => {
    return (
        <motion.div variants={fadeUp} transition={transitionFast}>
            <div
                className={cn(
                    statsCardVariants({ intent }),
                    cardClassName
                )}
            >
                <div
                    className={cn(
                        'flex items-center justify-between',
                        headerClassName
                    )}
                >
                    <Typography variant="caption" intent="muted">
                        {label}
                    </Typography>

                    <div className={statsCardIconVariants({ intent })}>
                        <Icon size={22} strokeWidth={2} />
                    </div>
                </div>

                <p
                    className={cn(
                        statsCardValueVariants({ intent }),
                        valueClassName
                    )}
                >
                    {value}
                </p>
            </div>
        </motion.div>
    );
};