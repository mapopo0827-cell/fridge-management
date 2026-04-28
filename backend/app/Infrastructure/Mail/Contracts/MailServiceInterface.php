<?php

declare(strict_types=1);

namespace App\Infrastructure\Mail\Contracts;

use App\Infrastructure\Mail\MailEnvelope;

interface MailServiceInterface
{
    public function send(MailEnvelope $envelope): void;
}
