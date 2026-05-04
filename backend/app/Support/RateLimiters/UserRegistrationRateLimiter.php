<?php

declare(strict_types=1);

namespace App\Support\RateLimiters;

use Illuminate\Http\Request;
use Illuminate\Cache\RateLimiting\Limit;
use App\ValueObjects\Email;

final class UserRegistrationRateLimiter
{
    public static function sendEmail(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue((string) $request->input('email', ''));

        return [
            Limit::perMinute(3)->by('ip:' . ($request->ip() ?? 'unknown')),
            Limit::perMinute(3)->by('email:' . md5($email)),
        ];
    }

    public static function verify(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $registrationId = (string) $request->input('registrationId');

        return [
            Limit::perMinute(10)->by('ip:' . ($request->ip() ?? 'unknown')),
            Limit::perMinute(10)->by('verify:' . md5($registrationId)),
        ];
    }

    public static function password(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $registrationId = (string) $request->input('registrationId');

        return [
            Limit::perMinute(5)->by('ip:' . ($request->ip() ?? 'unknown')),
            Limit::perMinute(5)->by('password:' . md5($registrationId)),
        ];
    }
}
