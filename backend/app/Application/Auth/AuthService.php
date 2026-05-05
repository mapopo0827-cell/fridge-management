<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Application\BaseService;
use App\Models\User;
use App\ValueObjects\Email;

/**
 * TODO: 
 * ・ユーザー権限登録機能。権限の呼び出し位置確認
 * ・廃棄時とかアラート出したほうがいいかも
 * ・FormRequestのバリデーションを自動生成
 * ・AWS構築→Terraform諦め
 * ・テストコードの実装
 * ・APIドキュメントの整備
 * ・設計書の整備
 * ・OpenAPIのリクエスト/レスポンスを使ってないところ多数。
 * ・認証フロー図
 * ・画面遷移図
 * ・GitHubAction→CI/CD時にECRのimageタグを.envかどっかに渡したい。
 * ・/home/miyazaki/projects/fridge-management/CLAUDE.md
 * 
 * バグ
 * ・消費ボタン押しても画面の数量が減らない。→serverFetchとgetListが別口で取得しているからっぽい→同件多数
 * ・操作履歴にオブジェクトが出てきてる。
 * ・ダッシュボードのページングが数字おかしい。
 * ・保管場所の個数とダッシュボードの個数が違う
 * ・在庫画面のページング外のアイテムがカウントされていない。
 * 
 * -----できればやりたい-----
 * ・在庫の数量を小数点で管理したい。（多い／普通／少ない）でもいいかなぁ
 * ・期限切れ前リマインド（◯日前）通知
 * ・グラフ機能（消費傾向とか）
 * ・家族共有冷蔵庫機能
 * 
 * -----案として存在-----
 * ・バーコード・レシート読み取り機能
 * ・料理提案機能
 * 
 **/

final class AuthService extends BaseService
{
    public function __construct(
        private readonly TokenService $tokenService
    ) {}

    public function register(string $name, Email $email, string $password): array
    {
        return $this->transaction(function () use ($name, $email, $password): array {
            $user = User::query()->create([
                'name' => $name,
                'email' => $email->value(),
                'password' => $password,
            ]);

            $token = $this->tokenService->issue($user);

            return $this->respondWithToken($token);
        });
    }

    public function login(Email $email, string $password): array
    {
        $token = $this->tokenService->attempt(
            $email->value(),
            $password
        );

        return $this->respondWithToken($token);
    }

    public function refresh(): array
    {
        $token = $this->tokenService->refresh();

        return $this->respondWithToken($token);
    }

    public function logout(): void
    {
        $this->tokenService->logout();
    }

    private function respondWithToken(string $token): array
    {
        return [
            'token' => $token,
            'token_type' => 'Bearer',
            'expires_in' => $this->tokenService->ttl(),
        ];
    }
}
