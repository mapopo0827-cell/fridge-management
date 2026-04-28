import { TriangleAlert } from "lucide-react";
import { Button } from "@/shared/components";
import { Typography } from "@/shared/components/Typography";

export interface Props {
    error: Error;
    onRetry: () => void;
}

export const ErrorFallback = ({ error, onRetry }: Props) => {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 p-8">
            <div className="rounded-2xl bg-rose-50 p-6">
                <TriangleAlert size={36} className="text-rose-400" strokeWidth={1.5} />
            </div>
            <Typography variant="h3" align="center">
                予期しないエラーが発生しました
            </Typography>
            <Typography variant="caption" align="center" unstableClassName="max-w-md">
                {error.message}
            </Typography>
            <Button onClick={onRetry} intent="primary" variant="solid" unstableClassName="mt-2">
                再読み込み
            </Button>
        </div>
    );
};
