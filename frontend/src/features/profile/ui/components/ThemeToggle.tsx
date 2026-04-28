'use client';

import { Card, CardContent, CardHeader, CardTitle, Button } from '@/shared/components';
import { themeStore, selectThemeMode } from '@/shared/stores/themeStore';

export const ThemeToggle = () => {
    const mode = themeStore(selectThemeMode);
    const toggle = themeStore((state) => state.toggle);

    return (
        <Card variant="elevated" unstableClassName="border border-gray-200/80">
            <CardHeader>
                <CardTitle>表示設定</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-900">ダークモード</p>
                        <p className="text-sm text-gray-500">現在: {mode === 'dark' ? 'オン' : 'オフ'}</p>
                    </div>
                    <Button
                        variant="outline"
                        onClick={toggle}
                        aria-pressed={mode === 'dark'}
                    >
                        {mode === 'dark' ? 'ライトに切替' : 'ダークに切替'}
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
};
