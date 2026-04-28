<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Exceptions\DomainException;
use App\Models\User;
use Illuminate\Contracts\Auth\Factory as AuthFactory;
use PHPOpenSourceSaver\JWTAuth\JWTGuard;

final class TokenService
{
    public function __construct(
        private readonly AuthFactory $auth
    ) {}

    private function guard(): JWTGuard
    {
        return $this->auth->guard('api');
    }

    public function issue(User $user): string
    {
        $token = $this->guard()->login($user);

        if (!is_string($token) || $token === '') {
            throw new DomainException('トークンの発行に失敗しました');
        }

        return $token;
    }

    public function attempt(string $email, string $password): string
    {
        $token = $this->guard()->attempt([
            'email' => $email,
            'password' => $password,
        ]);

        if (!is_string($token) || $token === '') {
            throw new DomainException('メールアドレスまたはパスワードが正しくありません');
        }

        return $token;
    }

    public function refresh(): string
    {
        return $this->guard()->refresh();
    }

    public function logout(): void
    {
        $this->guard()->logout();
    }

    public function ttl(): int
    {
        return $this->guard()->factory()->getTTL() * 60;
    }
}
