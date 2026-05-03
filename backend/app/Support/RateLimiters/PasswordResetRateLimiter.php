<?php

declare(strict_types=1);

namespace App\Support\RateLimiters;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use App\ValueObjects\Email;

final class PasswordResetRateLimiter
{
    public static function email(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue(
            (string) $request->input('email', '')
        );

        Log::info('RATE_LIMITER_PASSWORD_RESET_EMAIL_HIT', [
            'throttle_name' => 'password-reset-email',
            'ip' => $request->ip(),
            'email' => $email,
            'route_name' => $request->route()?->getName(),
            'path' => $request->path(),
            'key_candidates' => [
                'ip:' . ($request->ip() ?? 'unknown-ip'),
                'password-reset-email:' . $email,
            ],
        ]);

        return [
            Limit::perMinute(5)
                ->by('ip:' . ($request->ip() ?? 'unknown-ip')),

            Limit::perMinute(5)
                ->by('password-reset-email:' . $email),
        ];
    }

    public static function execute(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue(
            (string) $request->input('email', '')
        );

        Log::info('RATE_LIMITER_PASSWORD_RESET_EXECUTE_HIT', [
            'throttle_name' => 'password-reset-execute',
            'ip' => $request->ip(),
            'email' => $email,
            'route_name' => $request->route()?->getName(),
            'path' => $request->path(),
            'key_candidates' => [
                'ip:' . ($request->ip() ?? 'unknown-ip'),
                'password-reset-execute:' . $email,
            ],
        ]);

        return [
            Limit::perMinute(10)
                ->by('ip:' . ($request->ip() ?? 'unknown-ip')),

            Limit::perMinute(10)
                ->by('password-reset-execute:' . $email),
        ];
    }
}
