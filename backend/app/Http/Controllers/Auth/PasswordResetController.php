<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\BaseController;
use App\Http\Requests\Auth\PasswordResetExecuteRequest;
use App\Http\Requests\Auth\PasswordResetRequest;
use App\Http\Responses\ApiResponse;
use App\Application\Auth\PasswordResetService;
use App\ValueObjects\Email;
use App\ValueObjects\Password;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

final class PasswordResetController extends BaseController
{
    public function __construct(
        private readonly PasswordResetService $service,
    ) {}

    public function requestReset(PasswordResetRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->service->sendResetLink(
                email: new Email($validated['email']),
                ipAddress: (string) $request->ip(),
            ),
            status: Response::HTTP_ACCEPTED,
        );
    }

    public function execute(PasswordResetExecuteRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->service->resetPassword(
                token: $validated['token'],
                email: new Email($validated['email']),
                password: new Password($validated['password']),
                passwordConfirmation: new Password($validated['password_confirmation']),
                ipAddress: (string) $request->ip(),
            )
        );
    }
}
