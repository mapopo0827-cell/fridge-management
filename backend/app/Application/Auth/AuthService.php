<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Application\BaseService;
use App\Models\User;
use App\ValueObjects\Email;

/**
 * TODO: 
 * ・ユーザー権限登録機能。権限の呼び出し位置確認
 * ・ValueObjectをふんだんに使う。
 * ・日時のフォーマット
 * ・在庫詳細画面への遷移がわかりにくい→ダブルクリックを導入
 * ・廃棄時とかアラート出したほうがいいかも
 * ・パスワードを忘れた場合の実装。Laravel標準のやつがある。
 * ・FormRequestのバリデーションを自動生成
 * 
 * バグ
 * ・消費ボタン押しても画面の数量が減らない。→serverFetchとgetListが別口で取得しているからっぽい→同件多数
 * ・解析結果を追加できない
 * ・操作履歴にオブジェクトが出てきてる。
 * ・ダッシュボードのページングが数字おかしい。
 * ・保管場所の個数とダッシュボードの個数が違う
 * ・在庫画面のページング外のアイテムがカウントされていない。
 * ・賞味期限を設定したい。在庫管理画面に編集ボタンを追加して、保管場所・数量・消費期限を設定できるようにする。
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
