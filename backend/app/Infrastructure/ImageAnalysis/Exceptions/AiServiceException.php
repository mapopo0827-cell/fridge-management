<?php

declare(strict_types=1);

namespace App\Infrastructure\ImageAnalysis\Exceptions;

use RuntimeException;

/**
 * AIサービス通信時の例外
 */
class AiServiceException extends RuntimeException
{
    private bool $retryable;

    public function __construct(
        string $message,
        bool $retryable = true,
        ?\Throwable $previous = null,
    ) {
        parent::__construct($message, 0, $previous);
        $this->retryable = $retryable;
    }

    public function isRetryable(): bool
    {
        return $this->retryable;
    }

    public static function imageNotFound(string $path): self
    {
        return new self("画像ファイルが見つかりません: {$path}", retryable: false);
    }

    public static function requestFailed(int $status, string $body): self
    {
        $retryable = $status >= 500;
        return new self("AIサービスリクエスト失敗 (HTTP {$status}): {$body}", retryable: $retryable);
    }

    public static function invalidResponse(): self
    {
        return new self('AIサービスのレスポンス形式が不正です', retryable: false);
    }

    public static function communicationError(string $message, ?\Throwable $previous = null): self
    {
        return new self("AIサービス通信エラー: {$message}", retryable: true, previous: $previous);
    }
}
