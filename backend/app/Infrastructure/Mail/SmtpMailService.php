<?php

declare(strict_types=1);

namespace App\Infrastructure\Mail;

use App\Infrastructure\Mail\Contracts\MailServiceInterface;
use Illuminate\Support\Facades\Mail;

use Illuminate\Support\Facades\Log;

final class SmtpMailService implements MailServiceInterface
{
    public function send(MailEnvelope $envelope): void
    {
        $logger = Log::channel('mail');

        try {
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

            $logger->info('mail queued', [
                'to' => $envelope->to->value(),
                'cc' => array_map(fn($e) => $e->value(), $envelope->cc),
                'bcc' => array_map(fn($e) => $e->value(), $envelope->bcc),
                'mailable' => get_class($envelope->mailable),
            ]);
        } catch (\Throwable $e) {
            $logger->error('mail send failed', [
                'to' => $envelope->to->value(),
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
            ]);

            throw $e;
        }
    }
}
