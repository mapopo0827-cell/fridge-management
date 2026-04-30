import { useCallback } from 'react';

type Params<T> = {
    onDoubleClick: (row: T) => void;
};

export const useSafeRowDoubleClick = <T,>({ onDoubleClick }: Params<T>) => {
    return useCallback(
        (row: T) =>
            (e: React.MouseEvent<HTMLDivElement>) => {
                const target = e.target as HTMLElement;

                // ボタン・リンク上なら無視
                if (target.closest('button, a, input, textarea, select')) return;

                onDoubleClick(row);
            },
        [onDoubleClick],
    );
};
