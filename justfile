set shell := ["bash", "-euc"]

# ============================================================
#  fridge-management — justfile
# ============================================================
#
#  使い方:
#    just setup        初回セットアップ（.env → build → init）
#    just up           コンテナ起動
#    just down         コンテナ停止
#    just logs         ログ閲覧
#    just test         テスト実行
#    just openapi      OpenAPI 全生成
#
#  環境切替:
#    ENV=prod just up  本番用 compose で起動
#
# ============================================================
# ────────────────────────────────────────
#  Variables
# ────────────────────────────────────────

env := env("ENV", "dev")
dc := if env == "prod" { "docker compose --env-file .env -f infra/docker-compose.yml -f infra/docker-compose.prod.yml" } else { "docker compose --env-file .env -f infra/docker-compose.yml -f infra/docker-compose.dev.yml" }
app := dc + " exec app"
artisan := app + " php artisan"
openapi_dir := "openapi"
bundle_yaml := openapi_dir + "/build/bundle.yaml"
bundle_json := openapi_dir + "/build/bundle.json"

# ════════════════════════════════════════
#  Setup
# ════════════════════════════════════════

# 初回セットアップ（.env 生成 → ビルド → アプリ初期化）
setup:
    @echo "── .env 生成 ──"
    [ -f .env ]                || cp .env.example .env
    [ -f backend/.env ]        || cp backend/.env.example backend/.env
    [ -f frontend/.env ] || cp frontend/example.env frontend/.env
    @echo "── コンテナビルド ──"
    just build
    @echo "── アプリ初期化 ──"
    just init
    @echo "✔ setup 完了"

# ════════════════════════════════════════
#  Infra（Docker）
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

# コンテナログ（サービス指定可: just logs app）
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
#  App（Laravel）
# ════════════════════════════════════════

# アプリ初期化（key 生成・JWT secret・マイグレーション＆シード）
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

# DB リセット（migrate:fresh --seed）⚠ データ全削除
fresh:
    {{ artisan }} migrate:fresh --seed --force

# テスト実行
test:
    {{ artisan }} test

# artisan コマンド（例: just artisan route:list）
artisan *args:
    {{ artisan }} {{ args }}

# キャッシュクリア（config / route / view / event）
cache-clear:
    {{ artisan }} config:clear
    {{ artisan }} route:clear
    {{ artisan }} view:clear
    {{ artisan }} event:clear

# 本番用キャッシュ最適化
optimize:
    {{ artisan }} optimize

# ════════════════════════════════════════
#  Frontend（Docker 内の Next.js）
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

# ════════════════════════════════════════
#  OpenAPI
# ════════════════════════════════════════

# Lint
openapi-lint:
    npx @redocly/cli lint {{ openapi_dir }}/openapi.yaml

# バンドル（lint → YAML + JSON）
openapi-bundle: openapi-lint
    mkdir -p {{ openapi_dir }}/build
    npx @redocly/cli bundle {{ openapi_dir }}/openapi.yaml -o {{ bundle_yaml }}
    npx @redocly/cli bundle {{ openapi_dir }}/openapi.yaml --dereferenced --ext json -o {{ bundle_json }}

# 生成物クリーン
openapi-clean:
    rm -rf {{ openapi_dir }}/build/*
    rm -rf frontend/src/__generated__/*
    rm -rf backend/app/__Generated__/*

# OpenAPI 全生成（lint → bundle → enums → DTO → zod → client → validators）
openapi: openapi-bundle
    @echo "── Enum 生成 ──"
    node {{ openapi_dir }}/scripts/generators/php-enums.mjs
    @echo "── PHP Response DTO 生成 ──"
    node {{ openapi_dir }}/scripts/generators/php-response-dtos.mjs
    @echo "── Zod スキーマ生成 ──"
    npx --prefix frontend openapi-zod {{ bundle_yaml }} -o frontend/src/__generated__/zod.ts
    @echo "── API クライアント生成 ──"
    npx --prefix frontend orval
    @echo "── バリデーター生成 ──"
    node {{ openapi_dir }}/scripts/generators/validators.mjs
    npx prettier --write frontend/src/__generated__/zod.validation.ts
    @echo "✔ openapi 全生成完了"