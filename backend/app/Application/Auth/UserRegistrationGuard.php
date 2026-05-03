<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Exceptions\DomainException;
use App\ValueObjects\Email;
use App\Models\User;
use App\Models\UserRegistration;
use App\ValueObjects\VerificationToken;

final class UserRegistrationGuard
{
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
