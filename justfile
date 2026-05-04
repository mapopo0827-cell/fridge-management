set shell := ["bash", "-euc"]

#  使い方:
#    just setup        初回セットアップ
#    just up           コンテナ起動
#    just down         コンテナ停止
#    just logs         ログ閲覧
#    just test         テスト実行
#    just openapi      OpenAPI 全生成
#
# ============================================================

# ────────────────────────────────────────
#  Variables
# ────────────────────────────────────────

set dotenv-load := true

env := `sh -c 'echo $APP_ENV'`
dc := if env == "prod" {
  "docker compose --env-file .env -f infra/docker-compose.yml -f infra/docker-compose.prod.yml"
} else {
  "docker compose --env-file .env -f infra/docker-compose.yml -f infra/docker-compose.dev.yml"
}

app := dc + " exec app"
artisan := app + " php artisan"
openapi_dir := "schema/openapi"
bundle_yaml := openapi_dir + "/build/bundle.yaml"
bundle_json := openapi_dir + "/build/bundle.json"

# ════════════════════════════════════════
#  Setup
# ════════════════════════════════════════

# 初回セットアップ
setup:
	@echo "── .env 生成 ──"
	test -f .env || cp .env.example .env
	test -f backend/.env || cp backend/.env.example backend/.env
	test -f frontend/.env || cp frontend/.env.example frontend/.env
	test -f infra/.env || cp infra/.env.example infra/.env

setup-install:
	@echo "── Install ──"
	pnpm install
	@echo "── backend install ──"
	cd backend && composer install
	@echo "── frontend install ──"
	cd frontend && pnpm install
	@echo "── コンテナビルド ──"
	just build
	@echo "── アプリ初期化 ──"
	just init
	@echo "✔ setup 完了"

# ════════════════════════════════════════
#  Infra
# ════════════════════════════════════════

# コンテナ起動
up:
    {{ dc }} up -d

# コンテナビルド＆起動
build:
    {{ dc }} up -d --build

# コンテナ停止
down:
    {{ dc }} down

# コンテナ再起動
restart:
    {{ dc }} down
    {{ dc }} up -d

# コンテナログ
logs *services:
    {{ dc }} logs -f --tail=200 {{ services }}

# コンテナ一覧
ps:
    {{ dc }} ps

# app コンテナにシェル接続
sh:
    {{ app }} sh

# PostgreSQL に接続
db:
    {{ dc }} exec db psql -U ${POSTGRES_USER:-fridge_management} -d ${POSTGRES_DB:-fridge_management}

# 全サービスのヘルスチェック
health:
    @echo "── nginx ──"
    curl -fsS http://localhost:${APP_PORT:-80}/nginx-health && echo " OK"
    @echo "── app (PHP-FPM) ──"
    {{ app }} php-fpm -t 2>&1 && echo " OK"
    @echo "── db ──"
    {{ dc }} exec db pg_isready -U ${POSTGRES_USER:-fridge_management} -d ${POSTGRES_DB:-fridge_management}
    @echo "── redis ──"
    {{ dc }} exec redis redis-cli ping

# ════════════════════════════════════════
#  App
# ════════════════════════════════════════

# アプリ初期化
init:
    {{ artisan }} key:generate --ansi
    {{ artisan }} jwt:secret --force --ansi
    {{ artisan }} migrate --seed --force

# マイグレーション
migrate:
    {{ artisan }} migrate --force

# シーダー実行
seed:
    {{ artisan }} db:seed --force

# DB リセット
fresh:
    {{ artisan }} migrate:fresh --seed --force

# テスト実行
test:
    {{ artisan }} test

# artisan コマンド
artisan *args:
    {{ artisan }} {{ args }}

# キャッシュクリア
cache-clear:
    {{ artisan }} optimize:clear
    {{ artisan }} cache:clear
    {{ artisan }} config:clear
    {{ artisan }} route:clear
    {{ artisan }} view:clear
    {{ artisan }} event:clear
    {{ artisan }} clear-compiled
    {{ artisan }} queue:restart

# 本番用キャッシュ最適化
optimize:
    {{ artisan }} optimize

# ════════════════════════════════════════
#  Frontend
# ════════════════════════════════════════

# コンテナ内で pnpm install
front-install:
    {{ dc }} exec frontend pnpm install

# コンテナ内で lint
front-lint:
    {{ dc }} exec frontend pnpm lint

# コンテナ内で型チェック
front-typecheck:
    {{ dc }} exec frontend pnpm tsc --noEmit

# コンテナ内でビルド
front-build:
    {{ dc }} exec frontend pnpm build

# フロントエンドをクリーンする
front-clean:
    sudo rm -rf frontend/.next
    sudo rm -rf frontend/node_modules
    cd frontend && pnpm install

# ════════════════════════════════════════
#  OpenAPI
# ════════════════════════════════════════

# Lint
openapi-lint:
    npx @redocly/cli lint {{ openapi_dir }}/openapi.yaml

# バンドル
openapi-bundle: openapi-lint
    mkdir -p {{ openapi_dir }}/build
    npx @redocly/cli bundle {{ openapi_dir }}/openapi.yaml -o {{ bundle_yaml }}
    npx @redocly/cli bundle {{ openapi_dir }}/openapi.yaml --dereferenced --ext json -o {{ bundle_json }}

# 生成物クリーン
openapi-clean:
    rm -rf {{ openapi_dir }}/build/*
    rm -rf frontend/src/__generated__/*
    rm -rf backend/app/__Generated__/*

# OpenAPI 全生成
openapi: openapi-bundle
    @echo "── OpenAPI validate completed ──"
    @echo "── Enum 生成 ──"
    node {{ openapi_dir }}/scripts/generators/php-enums.mjs
    @echo "── PHP Response DTO 生成 ──"
    node {{ openapi_dir }}/scripts/generators/php-response-dtos.mjs
    @echo "── Zod スキーマ生成 ──"
    npx --prefix frontend openapi-zod {{ bundle_yaml }} -o frontend/src/__generated__/zod.ts
    @echo "── API クライアント生成 ──"
    npx --prefix frontend orval
    @echo "── バリデーター生成（OpenAPI起点） ──"
    node {{ openapi_dir }}/scripts/generators/validators.mjs
    @echo "── field-labels 同期（frontend/backend） ──"
    node {{ openapi_dir }}/scripts/generators/sync-field-labels.mjs
    npx prettier --write frontend/src/__generated__/zod.validation.ts
    @echo "── 再生成検証（必要工程） ──"
    test -f frontend/src/__generated__/field-labels.json
    test -f backend/app/__Generated__/field-labels.json
    @echo "✔ openapi 全生成完了"