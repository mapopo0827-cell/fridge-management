<?php

declare(strict_types=1);

namespace App\Infrastructure\Mail;

use App\Infrastructure\Mail\Contracts\MailServiceInterface;
use Illuminate\Support\Facades\Mail;

final class SmtpMailService implements MailServiceInterface
{
    public function send(MailEnvelope $envelope): void
    {
        $mailer = Mail::to($envelope->to->value());

        if ($envelope->cc !== []) {
            $mailer->cc(array_map(fn($e) => $e->value(), $envelope->cc));
        }

        if ($envelope->bcc !== []) {
            $mailer->bcc(array_map(fn($e) => $e->value(), $envelope->bcc));
        }

        foreach ($envelope->attachments as $file) {
            $envelope->mailable->attach($file);
        }

        $mailer->queue($envelope->mailable);
    }
}
