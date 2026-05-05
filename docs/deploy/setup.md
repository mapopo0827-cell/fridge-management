# Production Deployment Setup

## 1. Principle

- EC2 は runtime のみ
- image build は GitHub Actions のみ
- deploy は deploy.sh を唯一の実行手段に統一
- latest は禁止し SHA tag を使用
- SSH 手動運用はしない（SSM 経由のみ）

## 2. One-time bootstrap on EC2

1. IAM role
   - AmazonSSMManagedInstanceCore
   - ECR pull 権限
2. Docker / Docker Compose v2 の導入
3. repository を EC2 に配置
4. infra/.env, backend/.env, frontend/.env を配置

## 3. Runtime env configuration

infra/.env は compose 共通設定の単一正本として扱う。

必須値:

- COMPOSE_PROJECT_NAME
- APP_PORT
- BACKEND_ENV_FILE
- FRONTEND_ENV_FILE
- APP_IMAGE
- FRONTEND_IMAGE
- QUEUE_IMAGE

## 4. Deploy by SSM trigger

SSM Run Command は次だけを実行する。

- cd <deploy_path>/infra
- ./deploy.sh deploy --release-id <sha> --app-image <uri> --frontend-image <uri>

## 5. deploy.sh operation

deploy.sh は以下を実行する。

1. 排他ロック取得
2. release 定義ファイル作成
3. ECR login
4. docker compose pull
5. docker compose up -d
6. ヘルス確認
7. 成功時 state 更新
8. 失敗時 rollback
9. image prune

## 6. Rollback

直前 release に戻す:

- ./deploy.sh rollback

特定 release に戻す:

- ./deploy.sh rollback --release-id <release_id>

## 7. Verification

- ./deploy.sh status
- docker compose -f docker-compose.prod.yml ps

## 8. Anti-patterns

- SSM に複雑な shell を書く
- CI に docker compose 手順を書く
- latest タグを使う
- 手動で EC2 に入って deploy する
