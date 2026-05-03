<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Application\BaseService;
use App\Application\Mail\Factories\PasswordResetMailFactory;
use App\Infrastructure\Mail\Contracts\MailServiceInterface;
use App\Infrastructure\Persistence\Auth\PasswordResetTokenQuery;
use App\Infrastructure\Persistence\Auth\PasswordResetTokenRepository;
use App\Infrastructure\Persistence\User\UserQuery;
use App\ValueObjects\Email;
use App\ValueObjects\Password;
use App\ValueObjects\PasswordResetToken;
use Carbon\CarbonImmutable;

final class PasswordResetService extends BaseService
{
    public function __construct(
        private readonly MailServiceInterface $mailService,
        private readonly PasswordResetMailFactory $mailFactory,
        private readonly PasswordResetTokenRepository $passwordResetTokenRepository,
        private readonly PasswordResetTokenQuery $passwordResetTokenQuery,
        private readonly UserQuery $userQuery,
        private readonly PasswordResetGuard $guard,
    ) {}

    public function sendResetLink(Email $email): array
    {
        $emailValue = $email->value();

        $ttlMinutes = (int) config('password_reset.ttl_minutes');
        $now = CarbonImmutable::now();

        $userExists = $this->userQuery->existsByEmail($emailValue);

        if ($userExists) {
            $token = PasswordResetToken::generate();

            $this->transaction(function () use ($emailValue, $token, $ttlMinutes, $now): void {

                $this->passwordResetTokenQuery->markAllAsUsedByEmail(
                    email: $emailValue,
                    now: $now,
                );

                $this->passwordResetTokenRepository->create([
                    'email' => $emailValue,
                    'token_hash' => $token->hashed(),
                    'expires_at' => $now->addMinutes($ttlMinutes),
                ]);
            });

            $resetUrl = sprintf(
                '%s?token=%s&email=%s',
                (string) config('password_reset.reset_frontend_url'),
                urlencode($token->value()),
                urlencode($email->value()),
            );

            $envelope = $this->mailFactory->make(
                to: $email,
                resetUrl: $resetUrl,
            );

            $this->mailService->send($envelope);
        }

        return [
            'message' => 'パスワードリセットメールを送信しました',
            'expires_in' => $ttlMinutes * 60,
        ];
    }

    public function resetPassword(
        string $token,
        Email $email,
        Password $password,
        Password $passwordConfirmation,
    ): array {
        $this->guard->assertPasswordMatched(
            $password->value(),
            $passwordConfirmation->value(),
        );

        $emailValue = $email->value();

        $password_reset_token = new PasswordResetToken($token);
        $now = CarbonImmutable::now();

        $this->transaction(function () use ($emailValue, $password_reset_token, $password, $now): void {

            $tokenRecord = $this->passwordResetTokenQuery->findValidToken(
                email: $emailValue,
                tokenHash: $password_reset_token->hashed(),
                now: $now,
            );

            $this->guard->assertValidToken($tokenRecord);

            $user = $this->userQuery->findAndLockByEmail($emailValue);

            $this->guard->assertUserExists($user);

            $user->update([
                'password' => $password->value(),
            ]);

            $this->passwordResetTokenRepository->markAsUsed(
                id: $tokenRecord->id,
                now: $now,
            );

            $this->passwordResetTokenQuery->markOtherTokensAsUsed(
                email: $emailValue,
                excludeId: $tokenRecord->id,
                now: $now,
            );
        });

        return [
            'message' => 'パスワードを再設定しました',
        ];
    }
}
