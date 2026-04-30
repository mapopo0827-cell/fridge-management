<?php

declare(strict_types=1);

namespace App\Application;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Psr\Log\LoggerInterface;

/**
 * アプリケーションサービス共通のトランザクションとロギングを提供する基底。
 */
abstract class BaseService
{
    private ?LoggerInterface $logger = null;

    /**
     * 必要になるまでロガーを生成しない。
     */
    protected function logger(): LoggerInterface
    {
        if ($this->logger === null) {
            $this->logger = Log::channel($this->logChannel());
        }

        return $this->logger;
    }

    protected function logChannel(): string
    {
        return 'default';
    }

    protected function log(string $message, array $context = []): void
    {
        $this->logger()->info($message, $context);
    }

    protected function logWarning(string $message, array $context = []): void
    {
        $this->logger()->warning($message, $context);
    }

    protected function logError(string $message, array $context = []): void
    {
        $this->logger()->error($message, $context);
    }

    protected function transaction(callable $callback): mixed
    {
        try {
            $result = DB::transaction($callback);

            $this->log('Transaction committed', [
                'service' => static::class,
            ]);

            return $result;
        } catch (\Throwable $e) {
            $this->logError('Transaction failed', [
                'service' => static::class,
                'error' => $e->getMessage(),
            ]);

            throw $e;
        }
    }
}
