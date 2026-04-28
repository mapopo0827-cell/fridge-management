<?php

declare(strict_types=1);

namespace App\Mail\Auth;

use Illuminate\Mail\Mailable;
use Illuminate\Contracts\Queue\ShouldQueue;

final class RegisterVerificationMail extends Mailable implements ShouldQueue
{
    public function __construct(
        private readonly string $verifyUrl,
        private readonly int $ttlMinutes,
    ) {}

    public function build(): self
    {
        return $this
            ->subject(__('mail.auth.register.subject'))
            ->view('emails.auth.register_verify')
            ->text('emails.auth.register_verify_plain')
            ->with([
                'verifyUrl' => $this->verifyUrl,
                'ttl' => $this->ttlMinutes,
            ]);
    }
}
