import { useEffect, useRef, useState } from 'react';
import { imageAnalysisApi } from '@/services/api';
import { useImageAnalysisStore } from '@/store';
import { isPollingStatus } from '@/shared';
import type { AnalysisResult } from '@/shared/types';

const POLLING_INTERVAL_MS = 2000;

/**
 * ポーリングトリガーhook
 * - jobIdでAPIをポーリングし、結果をstoreへそのまま格納する
 * - データ加工・状態変換は行わない
 */
export function usePolling(jobId: string) {
  const setAnalysisResult = useImageAnalysisStore((s) => s.setAnalysisResult);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let mounted = true;

    const poll = async () => {
      try {
        const data = await imageAnalysisApi.getAnalysisResult(jobId);
        if (!mounted) return;

        setResult(data);
        setAnalysisResult(data);
        setError(null);

        // ポーリング継続不要なら停止
        if (!isPollingStatus(data.status) && intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      } catch (e) {
        if (!mounted) return;
        setError(e instanceof Error ? e.message : '通信エラー');
      }
    };

    // 即時実行 + インターバル
    poll();
    intervalRef.current = setInterval(poll, POLLING_INTERVAL_MS);

    return () => {
      mounted = false;
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [jobId, setAnalysisResult]);

  return { result, error };
}
