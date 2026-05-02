<?php

declare(strict_types=1);

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\BaseController;
use App\Http\Responses\ApiResponse;
use App\ValueObjects\Email;
use Illuminate\Http\JsonResponse;
use App\Application\Auth\UserRegistrationService;
use App\Http\Requests\Auth\RegisterEmailRequest;
use App\Http\Requests\Auth\RegisterPasswordRequest;
use App\Http\Requests\Auth\RegisterVerifyRequest;
use App\ValueObjects\Password;
use App\ValueObjects\VerificationToken;
use Illuminate\Http\Response;

final class UserRegistrationController extends BaseController
{
    public function __construct(
        private readonly UserRegistrationService $service,
    ) {}

    public function registerEmail(RegisterEmailRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->service->sendRegisterEmail(
                email: new Email($validated['email']),
                ipAddress: (string) $request->ip(),
            ),
            status: Response::HTTP_ACCEPTED,
        );
    }

    public function verifyRegisterEmail(RegisterVerifyRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->service->verifyRegisterEmail(
                registrationId: (string) $validated['registrationId'],
                verificationToken: new VerificationToken($validated['token']),
                ipAddress: (string) $request->ip(),
            )
        );
    }

    public function registerPassword(RegisterPasswordRequest $request): JsonResponse
    {
        $validated = $request->validated();

        return ApiResponse::success(
            data: $this->service->registerPassword(
                registrationId: (string) $validated['registrationId'],
                password: new Password($validated['password']),
                passwordConfirmation: new Password($validated['password_confirmation']),
                ipAddress: (string) $request->ip(),
            ),
            status: Response::HTTP_CREATED,
        );
    }
}
