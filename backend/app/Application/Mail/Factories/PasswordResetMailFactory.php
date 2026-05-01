<?php

declare(strict_types=1);

namespace App\Application\Mail\Factories;

use App\Infrastructure\Mail\MailEnvelope;
use App\Mail\Auth\PasswordResetMail;
use App\ValueObjects\Email;

final class PasswordResetMailFactory
{
    public function make(
        Email $to,
        string $resetUrl,
    ): MailEnvelope {
        $mailable = new PasswordResetMail(
            resetUrl: $resetUrl,
            ttlMinutes: (int) config('password_reset.ttl_minutes'),
        );

        return new MailEnvelope(
            mailable: $mailable,
            to: $to,
        );
    }
}
