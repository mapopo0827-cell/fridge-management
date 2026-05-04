<?php

declare(strict_types=1);

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Log;
use Illuminate\Cache\RateLimiting\Limit;
use App\Support\RateLimiters\PasswordResetRateLimiter;
use App\Support\RateLimiters\UserRegistrationRateLimiter;
use App\Support\RateLimiters\LoginRateLimiter;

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
            Log::info('RATE_LIMITER_API_HIT', [
                'throttle_name' => 'api',
                'ip' => $request->ip(),
                'route_name' => $request->route()?->getName(),
                'path' => $request->path(),
                'key_candidates' => [
                    'ip:' . ($request->ip() ?? 'unknown-ip'),
                ],
            ]);

            if (app()->environment('local')) {
                return Limit::none();
            }

            return Limit::perMinute(60)
                ->by('ip:' . ($request->ip() ?? 'unknown-ip'));
        });

        RateLimiter::for(
            'login',
            fn($request) => LoginRateLimiter::handle($request)
        );

        RateLimiter::for(
            'register-email',
            fn($request) => UserRegistrationRateLimiter::sendEmail($request)
        );

        RateLimiter::for(
            'register-verify',
            fn($request) => UserRegistrationRateLimiter::verify($request)
        );

        RateLimiter::for(
            'register-password',
            fn($request) => UserRegistrationRateLimiter::password($request)
        );

        RateLimiter::for(
            'password-reset-email',
            fn(Request $request)
            => PasswordResetRateLimiter::email($request)
        );

        RateLimiter::for(
            'password-reset-execute',
            fn(Request $request)
            => PasswordResetRateLimiter::execute($request)
        );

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
