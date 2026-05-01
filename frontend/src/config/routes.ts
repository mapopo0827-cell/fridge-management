export enum AppRoutePath {
    /** ルート */
    Root = '/',
    /** ログイン */
    Login = '/login',
    /** 登録: メール入力 */
    RegisterEmail = '/register/email',
    /** 登録: メール認証 */
    RegisterVerify = '/register/verify',
    /** 登録: パスワード設定 */
    RegisterPassword = '/register/password',
    /** パスワードリセット実行 */
    PasswordResetExecute = '/password-reset/execute',
    /** パスワードリセットメール送信 */
    PasswordResetRequest = '/password-reset/request',
    /** プロフィール */
    Profile = '/profile',
    /** ダッシュボード */
    Dashboard = '/dashboard',
    /** 食材管理 */
    Foods = '/foods',
    /** 保管場所 */
    Containers = '/containers',
    /** 在庫管理 */
    Inventories = '/inventories',
}
