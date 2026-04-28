<?php

declare(strict_types=1);

namespace App\Infrastructure\Mail;

use App\ValueObjects\Email;
use Illuminate\Mail\Mailable;

final class MailEnvelope
{
    public function __construct(
        public readonly Mailable $mailable,
        public readonly Email $to,
        public readonly array $cc = [],
        public readonly array $bcc = [],
        public readonly array $attachments = [],
    ) {}
}
