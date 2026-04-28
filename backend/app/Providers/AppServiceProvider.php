<?php

declare(strict_types=1);

namespace App\Providers;

use App\Infrastructure\ImageAnalysis\Client\AiServiceClient;
use App\Infrastructure\ImageAnalysis\Contracts\ImageAnalyzerInterface;
use App\Infrastructure\Mail\Contracts\MailServiceInterface;
use App\Infrastructure\Mail\SmtpMailService;
use Illuminate\Support\ServiceProvider;

/**
 * アプリケーション全体のサービスプロバイダー
 */
class AppServiceProvider extends ServiceProvider
{
    /**
     * 登録
     */
    public function register(): void
    {
        $this->app->bind(ImageAnalyzerInterface::class, AiServiceClient::class);
        $this->app->bind(MailServiceInterface::class, SmtpMailService::class);
    }
}
