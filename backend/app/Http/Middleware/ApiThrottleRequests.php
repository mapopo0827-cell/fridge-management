<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;
use App\Http\Responses\ApiResponse;

class ApiThrottleRequests extends ThrottleRequests
{
    public function handle($request, Closure $next, ...$parameters)
    {
        Log::info('API_THROTTLE_MIDDLEWARE_HIT', [
            'parameters' => $parameters,
            'ip' => $request->ip(),
            'path' => $request->path(),
            'route_name' => $request->route()?->getName(),
            'middleware' => $request->route()?->gatherMiddleware(),
        ]);

        return parent::handle($request, $next, ...$parameters);
    }

    protected function buildResponse($key, $maxAttempts)
    {
        return ApiResponse::error(
            message: 'リクエスト回数が上限に達しました',
            status: Response::HTTP_TOO_MANY_REQUESTS,
            code: 'RATE_LIMITED'
        );
    }
}
