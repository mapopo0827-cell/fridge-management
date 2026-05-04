<?php

declare(strict_types=1);

namespace App\Support\RateLimiters;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use App\ValueObjects\Email;

final class PasswordResetRateLimiter
{
    public static function email(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue((string) $request->input('email', ''));

        return [
            Limit::perMinute(5)->by('ip:' . ($request->ip() ?? 'unknown-ip')),
            Limit::perMinute(5)->by('password-reset-email:' . $email),
        ];
    }

    public static function execute(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue((string) $request->input('email', ''));

        return [
            Limit::perMinute(10)->by('ip:' . ($request->ip() ?? 'unknown-ip')),
            Limit::perMinute(10)->by('password-reset-execute:' . md5($email)),
        ];
    }
}
