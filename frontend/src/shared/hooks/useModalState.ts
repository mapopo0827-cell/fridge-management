'use client';

import { useCallback, useState } from 'react';

type ModalState<T> =
    | { mode: 'closed' }
    | { mode: 'create' }
    | { mode: 'edit'; target: T };

export type ModalMode = ModalState<unknown>['mode'];

export interface UseModalStateResult<T> {
    mode: ModalMode;
    target: T | undefined;
    isOpen: boolean;
    openCreate: () => void;
    openEdit: (target: T) => void;
    close: () => void;
}

/**
 * CRUDモーダルの状態管理フック
 */
export function useModalState<T>(): UseModalStateResult<T> {
    const [state, setState] = useState<ModalState<T>>({ mode: 'closed' });

    const openCreate = useCallback(() => {
        setState({ mode: 'create' });
    }, []);

    const openEdit = useCallback((target: T) => {
        setState({ mode: 'edit', target });
    }, []);

    const close = useCallback(() => {
        setState({ mode: 'closed' });
    }, []);

    return {
        mode: state.mode,
        target: state.mode === 'edit' ? state.target : undefined,
        isOpen: state.mode !== 'closed',
        openCreate,
        openEdit,
        close,
    };
}
