<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Exceptions\DomainException;
use Illuminate\Support\Facades\RateLimiter;
use App\ValueObjects\Email;
use App\Models\User;
use App\Models\UserRegistration;
use App\ValueObjects\VerificationToken;

final class AuthRegistrationGuard
{
    // TODO:試行回数はProviderで管理したい。
    public function assertSendRateLimit(Email $email, string $ipAddress): void
    {
        $key = sprintf('register-email:%s:%s', $email->value(), $ipAddress);

        if (RateLimiter::tooManyAttempts($key, 3)) {
            throw new DomainException('試行回数が上限に達しました。時間をおいて再度お試しください', 'RATE_LIMITED');
        }

        RateLimiter::hit($key, 600);
    }

    public function assertVerifyRateLimit(string $registrationId, string $ipAddress): void
    {
        $key = sprintf('register-verify:%s:%s', $registrationId, $ipAddress);

        if (RateLimiter::tooManyAttempts($key, 10)) {
            throw new DomainException('試行回数が上限に達しました。時間をおいて再度お試しください', 'RATE_LIMITED');
        }

        RateLimiter::hit($key, 600);
    }

    public function assertPasswordRateLimit(string $registrationId, string $ipAddress): void
    {
        $key = sprintf('register-password:%s:%s', $registrationId, $ipAddress);

        if (RateLimiter::tooManyAttempts($key, 5)) {
            throw new DomainException('試行回数が上限に達しました。時間をおいて再度お試しください', 'RATE_LIMITED');
        }

        RateLimiter::hit($key, 600);
    }

    public function assertUserNotRegistered(Email $email): void
    {
        if (User::query()->where('email', $email->value())->exists()) {
            throw new DomainException('このメールアドレスは既に登録されています', 'EMAIL_ALREADY_REGISTERED');
        }
    }

    public function assertVerificationTokenNotExpired(UserRegistration $registration): void
    {
        if ($registration->verification_expires_at === null || $registration->verification_expires_at->isPast()) {
            throw new DomainException('認証トークンの有効期限が切れています', 'REGISTER_VERIFICATION_EXPIRED');
        }
    }

    public function assertRegistrationNotEmailVerified(UserRegistration $registration): void
    {
        if ($registration->isEmailVerified()) {
            throw new DomainException('メール認証は既に完了しています', 'REGISTER_ALREADY_COMPLETED');
        }
    }

    public function assertRegistrationPendingEmail(UserRegistration $registration): void
    {
        if (!$registration->isPendingEmail()) {
            throw new DomainException('メール認証に進めない状態です', 'REGISTER_INVALID_STATUS');
        }
    }

    public function assertVerificationTokenMatched(
        UserRegistration $registration,
        VerificationToken $verificationToken,
    ): void {
        if (!hash_equals((string) $registration->verification_token_hash, $verificationToken->hashed())) {
            throw new DomainException('認証トークンが正しくありません', 'REGISTER_VERIFICATION_INVALID');
        }
    }

    public function assertRegistrationEmailVerified(UserRegistration $registration): void
    {
        if (!$registration->isEmailVerified()) {
            throw new DomainException('メール認証が完了していません', 'REGISTER_NOT_VERIFIED');
        }
    }

    public function assertRegistrationNotCompleted(UserRegistration $registration): void
    {
        if ($registration->isCompleted()) {
            throw new DomainException('この登録フローは既に完了しています', 'REGISTER_ALREADY_COMPLETED');
        }
    }
}
