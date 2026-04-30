<?php

declare(strict_types=1);

namespace App\Mail\Auth;

use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;

final class PasswordResetMail extends Mailable implements ShouldQueue
{
    public function __construct(
        private readonly string $resetUrl,
        private readonly int $ttlMinutes,
    ) {}

    public function build(): self
    {
        return $this
            ->subject(__('mail.auth.password_reset.subject'))
            ->view('emails.auth.password_reset')
            ->text('emails.auth.password_reset_plain')
            ->with([
                'resetUrl' => $this->resetUrl,
                'ttl' => $this->ttlMinutes,
            ]);
    }
}
