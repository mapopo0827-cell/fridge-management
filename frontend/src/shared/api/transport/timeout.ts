/**
 * タイムアウト付き非同期実行ラッパー
 */
export async function withHttpTimeout<T>(
    timeout: number,
    fn: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);

    try {
        return await fn(controller.signal);
    } finally {
        clearTimeout(timer);
    }
}
