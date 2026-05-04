<?php

namespace App\Http\Middleware;

use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Support\Facades\Log;
use Symfony\Component\HttpFoundation\Response;
use App\Http\Responses\ApiResponse;

class ApiThrottleRequests extends ThrottleRequests
{
    protected function buildResponse($key, $maxAttempts)
    {
        Log::channel('throttle')->warning('throttle', [
            'key' => $key,
            'ip' => request()->ip(),
            'path' => request()->path(),
            'route_name' => request()->route()?->getName(),
            'user_id' => optional(request()->user())->id,
            'user_agent' => request()->userAgent(),
            'max_attempts' => $maxAttempts,
        ]);

        return ApiResponse::error(
            message: 'リクエスト回数が上限に達しました',
            status: Response::HTTP_TOO_MANY_REQUESTS,
            code: 'RATE_LIMITED'
        );
    }
}
