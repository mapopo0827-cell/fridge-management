import { PublicLayout } from '@/shared/components/layouts/PublicLayout';

/**
 * 公開ページ用レイアウト
 */
export default function PublicLayoutWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    return <PublicLayout>{children}</PublicLayout>;
}
