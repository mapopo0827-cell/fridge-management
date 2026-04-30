'use client';

import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import type { Column } from '@tanstack/react-table';
import { Typography } from '@/shared/components/Typography';

interface Props<T> {
    column: Column<T, unknown>;
    label: string;
    className?: string;
}

export const SortableHeader = <T,>({ column, label, className }: Props<T>) => {
    if (!column.getCanSort()) {
        return (
            <Typography variant="caption" intent="muted" unstableClassName={className}>
                {label}
            </Typography>
        );
    }

    const sorted = column.getIsSorted();

    return (
        <button
            type="button"
            onClick={column.getToggleSortingHandler()}
            className={`inline-flex items-center gap-1 hover:text-gray-700 transition-colors ${className ?? ''}`}
        >
            <Typography variant="caption" intent="muted">{label}</Typography>
            {sorted === 'asc' ? (
                <ArrowUp size={12} className="text-gray-600" />
            ) : sorted === 'desc' ? (
                <ArrowDown size={12} className="text-gray-600" />
            ) : (
                <ArrowUpDown size={12} className="text-gray-300" />
            )}
        </button>
    );
};
