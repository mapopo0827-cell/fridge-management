<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\BaseController;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Responses\ApiResponse;
use App\Application\Auth\AuthService;
use App\ValueObjects\Email;
use Illuminate\Http\JsonResponse;

final class AuthController extends BaseController
{
    public function __construct(
        private readonly AuthService $service,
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
}
