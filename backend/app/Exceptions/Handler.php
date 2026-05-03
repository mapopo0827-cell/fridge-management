<?php

declare(strict_types=1);

namespace App\Exceptions;

use App\Http\Responses\ApiResponse;
use Illuminate\Auth\Access\AuthorizationException;
use Illuminate\Auth\AuthenticationException;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use Illuminate\Foundation\Exceptions\Handler as ExceptionHandler;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\HttpExceptionInterface;
use Illuminate\Http\Request;
use Throwable;

class Handler extends ExceptionHandler
{
    /**
     * The list of inputs that are never flashed on validation exceptions.
     *
     * @var array<int, string>
     */
    protected $dontFlash = [
        'password',
    ];

    /**
     * Register the exception handling callbacks for the application.
     */
    public function register(): void
    {
        // 検証エラー
        $this->renderable(function (ValidationException $e, $request) {

            return ApiResponse::error(
                message: 'Validation failed',
                status: Response::HTTP_UNPROCESSABLE_ENTITY,
                errors: $e->errors(),
                code: 'VALIDATION_ERROR'
            );
        });

        // ドメイン例外
        $this->renderable(function (DomainException $e, $request) {
            Log::channel('api')->warning('Domain exception', $this->buildContext($request, $e, Response::HTTP_BAD_REQUEST));

            return ApiResponse::error(
                message: $e->getMessage(),
                status: Response::HTTP_BAD_REQUEST,
                code: $e->getErrorCode()
            );
        });

        // 認証エラー
        $this->renderable(function (AuthenticationException $e, $request) {
            Log::channel('api')->warning('Authentication exception', $this->buildContext($request, $e, Response::HTTP_UNAUTHORIZED));

            return ApiResponse::error(
                message: $e->getMessage(),
                status: Response::HTTP_UNAUTHORIZED,
                code: 'AUTH_ERROR'
            );
        });

        // 認可エラー
        $this->renderable(function (AuthorizationException $e, $request) {
            Log::channel('api')->warning('Authorization exception', $this->buildContext($request, $e, Response::HTTP_FORBIDDEN));

            return ApiResponse::error(
                message: $e->getMessage(),
                status: Response::HTTP_FORBIDDEN,
                code: 'FORBIDDEN_ERROR'
            );
        });

        $this->renderable(function (ThrottleRequestsException $e, $request) {
            Log::error('THROTTLE_EXCEPTION', [
                'url' => $request->fullUrl(),
                'path' => $request->path(),
                'method' => $request->method(),
                'ip' => $request->ip(),
                'input' => $request->all(),
                'headers' => $request->headers->all(),
                'route_name' => $request->route()?->getName(),
                'middleware' => $request->route()?->gatherMiddleware(),
                'exception_message' => $e->getMessage(),
            ]);

            return response()->json([
                'message' => 'THROTTLE_HIT',
            ], 429);
        });

        // その他の例外
        $this->renderable(function (Throwable $e, $request) {
            $status = $this->resolveThrowableStatus($e);

            Log::channel('api')->log(
                $status >= Response::HTTP_INTERNAL_SERVER_ERROR ? 'error' : 'warning',
                'Unhandled exception',
                $this->buildContext($request, $e, $status)
            );

            return ApiResponse::error(
                message: $status >= Response::HTTP_INTERNAL_SERVER_ERROR ? 'Internal Server Error' : $e->getMessage(),
                status: $status,
                code: 'INTERNAL_ERROR'
            );
        });
    }

    /**
     * HTTPステータスコードを正規化する。
     *
     * @param int $code HTTPステータスコード
     * @param int $defaultStatus 不正な場合に使用するHTTPステータスコード
     * @return int HTTPステータスコード
     */
    private function normalizeStatusCode(int $code, int $defaultStatus = Response::HTTP_INTERNAL_SERVER_ERROR): int
    {
        return $code >= 400 && $code < 600 ? $code : $defaultStatus;
    }

    /**
     * 例外オブジェクトからHTTPステータスコードを解決する。
     * 
     * @param Throwable $e 例外オブジェクト
     * @return int HTTPステータスコード
     */
    private function resolveThrowableStatus(Throwable $e): int
    {
        // HttpExceptionInterface を実装している場合は、そのHTTPステータスコードを使用する
        if ($e instanceof HttpExceptionInterface) {
            return $this->normalizeStatusCode($e->getStatusCode());
        }

        return $this->normalizeStatusCode((int) $e->getCode());
    }

    /**
     * 例外発生時のコンテキスト情報を構築する。
     * 
     * @param Request $request HTTPリクエスト
     * @param Throwable $e 例外オブジェクト
     * @param int $status HTTPステータスコード
     * @return array<string, mixed> コンテキスト情報
     */
    private function buildContext(Request $request, Throwable $e, int $status): array
    {
        return [
            'method' => $request->method(),
            'endpoint' => $request->path(),
            'status_code' => $status,
            'exception' => $e::class,
            'error_message' => $e->getMessage(),
            'trace' => $e->getTraceAsString(),
        ];
    }
}
