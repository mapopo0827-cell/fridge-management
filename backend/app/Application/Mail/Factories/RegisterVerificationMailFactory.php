<?php

declare(strict_types=1);

namespace App\Application\Mail\Factories;

use App\Infrastructure\Mail\MailEnvelope;
use App\Mail\Auth\RegisterVerificationMail;
use App\ValueObjects\Email;

final class RegisterVerificationMailFactory
{
    public function make(
        Email $to,
        string $verifyUrl,
    ): MailEnvelope {
        $mailable = new RegisterVerificationMail(
            verifyUrl: $verifyUrl,
            ttlMinutes: config('registration.verification_ttl_minutes'),
        );

        return new MailEnvelope(
            mailable: $mailable,
            to: $to,
        );
    }
}
