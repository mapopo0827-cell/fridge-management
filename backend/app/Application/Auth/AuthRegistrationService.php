<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Application\BaseService;
use App\Application\Mail\Factories\RegisterVerificationMailFactory;
use App\Exceptions\DomainException;
use App\Infrastructure\Mail\Contracts\MailServiceInterface;
use App\Infrastructure\Persistence\Auth\AuthRegistrationQuery;
use App\Models\User;
use App\Models\UserRegistration;
use App\ValueObjects\Email;
use App\ValueObjects\Password;
use App\ValueObjects\VerificationToken;
use Carbon\CarbonImmutable;

final class AuthRegistrationService extends BaseService
{
    public function __construct(
        private readonly TokenService $tokenService,
        private readonly MailServiceInterface $mailService,
        private readonly RegisterVerificationMailFactory $mailFactory,
        private readonly AuthRegistrationGuard $guard,
        private readonly AuthRegistrationQuery $query,
    ) {}

    public function sendRegisterEmail(Email $email, string $ipAddress): array
    {
        $this->guard->assertSendRateLimit($email, $ipAddress);
        $this->guard->assertUserNotRegistered($email);

        $verificationToken = VerificationToken::generate();

        $ttlMinutes = (int) config('registration.verification_ttl_minutes', 10);
        $now = CarbonImmutable::now();

        $registration = UserRegistration::query()->updateOrCreate(
            ['email' => $email->value()],
            [
                'status' => UserRegistration::STATUS_PENDING_EMAIL,
                'verification_token_hash' => $verificationToken->hashed(),
                'verification_expires_at' => $now->addMinutes($ttlMinutes),
                'email_verified_at' => null,
                'completed_at' => null,
            ],
        );

        $verifyUrl = sprintf(
            '%s?registrationId=%s&token=%s',
            (string) config('registration.verify_frontend_url'),
            urlencode((string) $registration->id),
            urlencode($verificationToken->value()),
        );

        $envelope = $this->mailFactory->make(
            to: $email,
            verifyUrl: $verifyUrl,
        );

        $this->mailService->send($envelope);

        $this->log('register email sent', [
            'email' => $email->value(),
        ]);

        return [
            'message' => '認証メールを送信しました',
            'expiresIn' => $ttlMinutes * 60,
            'registrationId' => (string) $registration->id,
        ];
    }

    public function verifyRegisterEmail(
        string $registrationId,
        VerificationToken $verificationToken,
        string $ipAddress,
    ): array {
        $this->guard->assertVerifyRateLimit($registrationId, $ipAddress);

        $registration = $this->getRequiredRegistration($registrationId);

        $this->guard->assertRegistrationNotEmailVerified($registration);
        $this->guard->assertRegistrationPendingEmail($registration);
        $this->guard->assertVerificationTokenNotExpired($registration);
        $this->guard->assertVerificationTokenMatched($registration, $verificationToken);

        $registration->update([
            'status' => UserRegistration::STATUS_EMAIL_VERIFIED,
            'email_verified_at' => now(),
        ]);

        $this->log('register email verified', [
            'registrationId' => $registrationId,
            'email' => $registration->email,
        ]);

        return [
            'message' => 'メール認証が完了しました',
        ];
    }

    public function registerPassword(
        string $registrationId,
        Password $password,
        Password $passwordConfirmation,
        string $ipAddress,
    ): array {
        if ($password->value() !== $passwordConfirmation->value()) {
            throw new DomainException('パスワードが一致しません', 'PASSWORD_MISMATCH');
        }

        $this->guard->assertPasswordRateLimit($registrationId, $ipAddress);

        $registration = $this->getRequiredRegistration($registrationId);
        $email = new Email($registration->email);

        $this->guard->assertUserNotRegistered($email);
        $this->guard->assertRegistrationEmailVerified($registration);
        $this->guard->assertRegistrationNotCompleted($registration);

        $user = null;

        $this->transaction(function () use ($email, $password, $registration, &$user): void {
            $user = User::query()->create([
                'name' => $email->prefix(),
                'email' => $email->value(),
                'password' => $password->value(),
            ]);

            $registration->update([
                'status' => UserRegistration::STATUS_COMPLETED,
                'completed_at' => now(),
            ]);
        });

        if (!$user instanceof User) {
            throw new DomainException('ユーザー登録に失敗しました', 'REGISTER_USER_CREATE_FAILED');
        }

        $token = $this->tokenService->issue($user);

        return [
            'message' => 'ユーザー登録が完了しました',
            'token' => $token,
            'token_type' => 'Bearer',
            'expires_in' => $this->tokenService->ttl(),
        ];
    }

    private function getRequiredRegistration(string $registrationId): UserRegistration
    {
        $registration = $this->query->findById($registrationId);

        if ($registration === null) {
            throw new DomainException('登録情報が見つかりません', 'REGISTER_NOT_FOUND');
        }

        return $registration;
    }
}
