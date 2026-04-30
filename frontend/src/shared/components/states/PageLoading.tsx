import { Spinner } from '@/shared/components/states/Spinner';
import { Typography } from '@/shared/components/Typography';

export const PageLoading = () => {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3">
            <Spinner size="lg" />
            <Typography variant="small" intent="muted">
                読み込み中…
            </Typography>
        </div>
    );
};
