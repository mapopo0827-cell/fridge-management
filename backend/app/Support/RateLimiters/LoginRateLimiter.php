<?php

declare(strict_types=1);

namespace App\Support\RateLimiters;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use App\ValueObjects\Email;

final class LoginRateLimiter
{
    public static function handle(Request $request): array
    {
        if (app()->environment('local')) {
            return [Limit::none()];
        }

        $email = Email::normalizeValue(
            (string) $request->input('email', '')
        );

        return [
            Limit::perMinute(10)
                ->by('login-ip:' . ($request->ip() ?? 'unknown-ip')),
            Limit::perMinute(5)
                ->by('login-email:' . md5($email)),
        ];
    }
}
