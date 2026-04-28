<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Logging\LogContextBuilder;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response as SymfonyResponse;

final class LogApiRequest
{
    public function __construct(
        private LogContextBuilder $logContextBuilder,
    ) {}

    public function handle(Request $request, Closure $next): SymfonyResponse
    {
        return $next($request);
    }

    public function terminate(Request $request, SymfonyResponse $response): void
    {
        Log::channel('api')->log(
            $this->resolveLogLevel($response->getStatusCode()),
            'API request completed',
            $this->logContextBuilder->fromRequestAndResponse($request, $response),
        );
    }

    private function resolveLogLevel(int $statusCode): string
    {
        if ($statusCode >= 500) {
            return 'error';
        }

        if ($statusCode >= 400) {
            return 'warning';
        }

        return 'info';
    }
}
