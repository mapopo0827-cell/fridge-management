'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/shared/utils/style';

const DEBOUNCE_MS = 300;

interface Props {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export const SearchInput = ({ value, onChange, placeholder = '検索...', className }: Props) => {
    const [localValue, setLocalValue] = useState(value);
    const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

    // 外部valueとの同期（URL変更時）
    useEffect(() => {
        setLocalValue(value);
    }, [value]);

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const next = e.target.value;
            setLocalValue(next);
            clearTimeout(timerRef.current);
            timerRef.current = setTimeout(() => onChange(next), DEBOUNCE_MS);
        },
        [onChange],
    );

    const handleClear = useCallback(() => {
        setLocalValue('');
        clearTimeout(timerRef.current);
        onChange('');
    }, [onChange]);

    // クリーンアップ
    useEffect(() => () => clearTimeout(timerRef.current), []);

    return (
        <div className={cn('relative', className)}>
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
                type="text"
                value={localValue}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-9 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-gray-400 focus:ring-1 focus:ring-gray-400"
            />
            {localValue && (
                <button
                    type="button"
                    onClick={handleClear}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                    <X size={14} />
                </button>
            )}
        </div>
    );
};
