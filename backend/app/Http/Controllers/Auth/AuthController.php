<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\BaseController;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\PasswordResetRequest;
use App\Http\Responses\ApiResponse;
use App\Application\Auth\AuthService;
use App\Application\Auth\PasswordResetRequestService;
use App\ValueObjects\Email;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Response;

final class AuthController extends BaseController
{
    public function __construct(
        private readonly AuthService $service,
        private readonly PasswordResetRequestService $passwordResetRequestService,
    ) {}

    public function login(LoginRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->service->login(
                email: new Email($validated['email']),
                password: $validated['password'],
            )
        );
    }

    public function logout(): JsonResponse
    {
        $this->service->logout();
        return ApiResponse::success();
    }

    public function refresh(): JsonResponse
    {
        return ApiResponse::success(
            data: $this->service->refresh()
        );
    }

    public function requestPasswordResetEmail(PasswordResetRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->passwordResetRequestService->sendResetEmail(
                email: new Email($validated['email']),
            ),
            status: Response::HTTP_ACCEPTED,
        );
    }
}
