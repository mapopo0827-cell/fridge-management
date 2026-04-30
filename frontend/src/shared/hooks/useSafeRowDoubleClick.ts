import { useCallback } from 'react';

type Params<T> = {
    onDoubleClick: (row: T) => void;
};

export const useSafeRowDoubleClick = <T,>({ onDoubleClick }: Params<T>) => {
    return useCallback(
        (row: T, e: React.MouseEvent<HTMLElement>) => {
            const target = e.target as HTMLElement;

            // ボタン・リンクなどのUI操作は無視
            if (target.closest('button, a, input, textarea, select')) return;

            onDoubleClick(row);
        },
        [onDoubleClick],
    );
};
