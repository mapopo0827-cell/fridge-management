<?php

declare(strict_types=1);

namespace App\Application\Auth;

use App\Application\BaseService;
use App\Models\User;
use App\ValueObjects\Email;

/**
 * TODO: 
 * ・ユーザー権限登録機能
 * ・ValueObjectをふんだんに使う。
 * ・食材の保存場所の簡易切り替え
 * ・日時のフォーマット
 * ・在庫詳細画面への遷移がわかりにくい→ダブルクリックを導入
 * ・廃棄時とかアラート出したほうがいいかも
 * ・エラー文の作成ロジックとラベルの管理をちゃんとやりたい
 * 
 * ・消費ボタン押しても画面の数量が減らない。→serverFetchとgetListが別口で取得しているからっぽい
 * ・解析結果を追加できない
 * 
 * バグ
 * ・操作履歴にオブジェクトが出てきてる。
 * ・検索ボックスに文字入れてる途中に検索かかるのが使いにくい。
 * ・ダッシュボードのページングが数字おかしい。
 * ・保管場所の個数とダッシュボードの個数が違う
 * ・在庫画面のページング外のアイテムがカウントされていない。
 * ・食材マスタ追加時に、場所を指定できない。
 * ・食材マスタがユーザーごとじゃない→t_foodsにして、ユーザーID入れる。
 * ・単位使ってないから消す。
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

/** ・スマホ連携。ReactNative想定
   ① 食材一覧表示

冷蔵庫内の食材を一覧で見る
表示項目：

名前
期限（色で警告）
保存場所（冷蔵 / 冷凍）



✅ 「使う側の画面」なので必須

② 食材追加（手入力）

名前
期限
カテゴリ（任意）
保存場所

✅ AIがなくても成立する基本線

③ カメラ撮影（スマホ最大の価値）

写真を撮る
プレビュー表示

✅ Webとの差別化ポイント

④ 画像アップロード → AI（SAM3）

撮影画像を API に送信
SAM3 が「切り抜き」だけ実行

✅ AIを“裏方”として使っているのが評価される

⑤ 切り抜き結果の確認（人が選ぶ）

マスク画像を表示
OK / やり直し

✅ AI任せにしない設計＝高評価

⑥ 保存 or キャンセル

保存 → 食材登録
キャンセル → 何もしない

✅ UXが完結する

📱 画面数でいうとこれだけ
1. 食材一覧画面
2. 食材追加画面
   ├ 手入力
   └ 写真 → AI → 確認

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
