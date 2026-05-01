<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Cache\RateLimiting\Limit;
use App\ValueObjects\Email;

/**
 * ルート情報を定義するサービスプロバイダー
 */
final class RouteServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        /**
         * 共通API制限
         */
        RateLimiter::for('api', function (Request $request) {
            if (app()->environment('local')) {
                return Limit::none();
            }

            return Limit::perMinute(60)
                ->by('ip:' . ($request->ip() ?? 'unknown-ip'));
        });

        /**
         * パスワードリセット（メール送信）
         */
        RateLimiter::for('password-reset-email', function (Request $request) {
            if (app()->environment('local')) {
                return Limit::none();
            }

            $email = Email::normalizeValue(
                (string) $request->input('email', '')
            );

            return [
                // IP単位
                Limit::perMinute(5)
                    ->by('ip:' . ($request->ip() ?? 'unknown-ip')),

                // Email単位（ブルートフォース対策）
                Limit::perMinute(5)
                    ->by('password-reset-email:' . $email),
            ];
        });

        /**
         * パスワードリセット（実行）
         */
        RateLimiter::for('password-reset-execute', function (Request $request) {
            if (app()->environment('local')) {
                return Limit::none();
            }

            $email = Email::normalizeValue(
                (string) $request->input('email', '')
            );

            return [
                // IP単位
                Limit::perMinute(10)
                    ->by('ip:' . ($request->ip() ?? 'unknown-ip')),

                // Email単位
                Limit::perMinute(10)
                    ->by('password-reset-execute:' . $email),
            ];
        });

        /**
         * ルーティング
         */
        $this->routes(function () {

            Route::middleware('api')
                ->prefix('api')
                ->group(base_path('routes/api.php'));

            Route::middleware('web')
                ->group(base_path('routes/web.php'));
        });
    }
}
