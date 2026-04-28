<?php

declare(strict_types=1);

namespace App\Infrastructure\ImageAnalysis\Contracts;

/**
 * 画像解析クライアントのインターフェース
 *
 * AI差し替え可能にするための抽象化。
 */
interface ImageAnalyzerInterface
{
    /**
     * 画像を解析して生レスポンスを返す。
     *
     * @param string $imagePath ストレージ上の画像パス
     * @param string|null $contextId ログ用コンテキストID
     * @return array<string, mixed> AI解析の生レスポンス
     *
     * @throws \App\Infrastructure\ImageAnalysis\Exceptions\AiServiceException 通信・解析失敗時
     */
    public function analyze(string $imagePath, ?string $contextId = null): array;
}
