<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Application\BaseService;
use App\Application\Mail\Factories\PasswordResetMailFactory;
use App\Infrastructure\Mail\Contracts\MailServiceInterface;
use App\Models\PasswordResetToken;
use App\Models\User;
use App\ValueObjects\Email;
use Carbon\CarbonImmutable;
use Illuminate\Support\Str;

final class PasswordResetRequestService extends BaseService
{
    public function __construct(
        private readonly MailServiceInterface $mailService,
        private readonly PasswordResetMailFactory $mailFactory,
    ) {}

    public function sendResetEmail(Email $email): array
    {
        $ttlMinutes = (int) config('password_reset.ttl_minutes', 30);
        $normalizedEmail = mb_strtolower(trim($email->value()));

        $userExists = User::query()
            ->where('email', $normalizedEmail)
            ->exists();

        if ($userExists) {
            $plainToken = Str::random(64);
            $now = CarbonImmutable::now();

            PasswordResetToken::query()->create([
                'email' => $normalizedEmail,
                'token_hash' => hash('sha256', $plainToken),
                'expires_at' => $now->addMinutes($ttlMinutes),
                'used_at' => null,
            ]);

            $resetUrl = sprintf(
                '%s?token=%s&email=%s',
                (string) config('password_reset.request_frontend_url'),
                urlencode($plainToken),
                urlencode($normalizedEmail),
            );

            $envelope = $this->mailFactory->make(
                to: new Email($normalizedEmail),
                resetUrl: $resetUrl,
            );

            $this->mailService->send($envelope);
        }

        $this->log('password reset email requested', [
            'email' => $normalizedEmail,
            'userExists' => $userExists,
        ]);

        return [
            'message' => 'パスワードリセットメールを送信しました',
            'expiresIn' => $ttlMinutes * 60,
        ];
    }
}
