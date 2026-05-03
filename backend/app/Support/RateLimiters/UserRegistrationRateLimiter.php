<?php

declare(strict_types=1);

namespace App\Support\RateLimiters;

use Illuminate\Http\Request;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\Log;
use App\ValueObjects\Email;

final class UserRegistrationRateLimiter
{
    public static function sendEmail(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue(
            (string) $request->input('email', '')
        );

        Log::info('RATE_LIMITER_REGISTER_EMAIL_HIT', [
            'throttle_name' => 'register-email',
            'ip' => $request->ip(),
            'email' => $email,
            'route_name' => $request->route()?->getName(),
            'path' => $request->path(),
            'key_candidates' => [
                'ip:' . ($request->ip() ?? 'unknown'),
                'register-email:' . $email,
            ],
        ]);

        return [
            Limit::perMinute(3)
                ->by('ip:' . ($request->ip() ?? 'unknown')),

            Limit::perMinute(3)
                ->by('register-email:' . $email),
        ];
    }

    public static function verify(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $registrationId = (string) $request->input('registrationId');

        Log::info('RATE_LIMITER_REGISTER_VERIFY_HIT', [
            'throttle_name' => 'register-verify',
            'ip' => $request->ip(),
            'registration_id' => $registrationId,
            'route_name' => $request->route()?->getName(),
            'path' => $request->path(),
            'key_candidates' => [
                'ip:' . ($request->ip() ?? 'unknown'),
                'register-verify:' . $registrationId,
            ],
        ]);

        return [
            Limit::perMinute(10)
                ->by('ip:' . ($request->ip() ?? 'unknown')),

            Limit::perMinute(10)
                ->by('register-verify:' . $registrationId),
        ];
    }

    public static function password(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $registrationId = (string) $request->input('registrationId');

        Log::info('RATE_LIMITER_REGISTER_PASSWORD_HIT', [
            'throttle_name' => 'register-password',
            'ip' => $request->ip(),
            'registration_id' => $registrationId,
            'route_name' => $request->route()?->getName(),
            'path' => $request->path(),
            'key_candidates' => [
                'ip:' . ($request->ip() ?? 'unknown'),
                'register-password:' . $registrationId,
            ],
        ]);

        return [
            Limit::perMinute(5)
                ->by('ip:' . ($request->ip() ?? 'unknown')),

            Limit::perMinute(5)
                ->by('register-password:' . $registrationId),
        ];
    }
}
