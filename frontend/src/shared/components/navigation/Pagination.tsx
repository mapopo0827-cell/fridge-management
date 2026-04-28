'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PageInfo } from '@/__generated__/model';
import { Button } from '@/shared/components/buttons/Button';
import { Typography } from '@/shared/components/Typography';

interface Props {
    pageInfo: PageInfo;
    onPageChange: (page: number) => void;
}

export const Pagination = ({ pageInfo, onPageChange }: Props) => {
    if (pageInfo.totalPages <= 1) return null;

    return (
        <div className="flex items-center justify-between px-2 pt-4">
            <Typography variant="caption" intent="muted">
                {pageInfo.totalItems}件中 {(pageInfo.currentPage - 1) * pageInfo.perPage + 1}-
                {Math.min(pageInfo.currentPage * pageInfo.perPage, pageInfo.totalItems)}件
            </Typography>
            <div className="flex items-center gap-1">
                <Button
                    variant="ghost"
                    size="sm"
                    disabled={pageInfo.currentPage <= 1}
                    onClick={() => onPageChange(pageInfo.currentPage - 1)}
                >
                    <ChevronLeft size={16} />
                </Button>
                <Typography variant="caption" unstableClassName="px-2 tabular-nums">
                    {pageInfo.currentPage} / {pageInfo.totalPages}
                </Typography>
                <Button
                    variant="ghost"
                    size="sm"
                    disabled={pageInfo.currentPage >= pageInfo.totalPages}
                    onClick={() => onPageChange(pageInfo.currentPage + 1)}
                >
                    <ChevronRight size={16} />
                </Button>
            </div>
        </div>
    );
};
