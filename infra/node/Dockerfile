# ---------- base ----------
# Node実行環境のベースイメージ
# Alpineを使う理由：
# - 軽量（本番デプロイ高速）
# - セキュリティ面でも攻撃面積が小さい
FROM node:20-alpine AS base

# 作業ディレクトリ（コンテナ内のルート）
WORKDIR /app

# pnpmを有効化（Node20はcorepack標準搭載）
# → チーム全体でpnpmバージョンを統一できる
RUN corepack enable


# ---------- deps ----------
# 依存関係インストール専用ステージ
# → レイヤキャッシュを最大化するため分離
FROM base AS deps

# lockファイルのみコピー（変更頻度が低い）
# → 依存関係キャッシュを効かせるため
COPY frontend/package.json frontend/pnpm-lock.yaml frontend/pnpm-workspace.yaml ./

# pnpmのキャッシュをDockerのマウントで永続化
# → CI/CDでも高速化
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile


# ---------- dev ----------
# 開発環境用（ホットリロード対応）
FROM base AS dev

# コンテナ起動時のエントリポイント
# → DB待機や初期化処理を書く想定
COPY infra/node/entrypoint.sh /usr/local/bin/entrypoint.sh

# 実行権限付与（これ忘れると起動しない）
RUN chmod +x /usr/local/bin/entrypoint.sh

ENV NODE_ENV=development

# Next.jsを外部からアクセス可能にする
ENV HOSTNAME="0.0.0.0"

EXPOSE 3000

# entrypointで前処理 → CMDで本体起動
ENTRYPOINT ["entrypoint.sh"]
CMD ["pnpm", "dev", "--hostname", "0.0.0.0", "--port", "3000"]


# ---------- build ----------
# 本番ビルド専用
FROM base AS build

# node_modulesはdepsステージから流用
# → 無駄な再install防止
COPY --from=deps /app/node_modules ./node_modules

# ソースコードコピー
COPY frontend/ .

# テレメトリ無効化（CIログ汚染防止）
ENV NEXT_TELEMETRY_DISABLED=1

# Next.jsビルド（standalone出力前提）
RUN pnpm build


# ---------- prod ----------
# 本番実行用（最小構成）
# → baseを使わずクリーンにするのがベストプラクティス
FROM node:20-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# -------------------------
# 🔴 セキュリティ設計の要点
# -------------------------
# rootでユーザーを作成し、
# 実行時は非rootユーザーに切り替える
# → コンテナ侵害時の被害最小化
USER root

# Alpineのadduser/addgroupはBusyBox仕様
# -S: system user/group
# -u/-g: UID/GID固定（ホストと合わせるため）
RUN addgroup -S nodejs -g 1001 \
    && adduser -S nextjs -u 1001

# -------------------------
# 🔴 ファイルコピー戦略
# -------------------------
# standalone構成：
# - server.js（エントリポイント）
# - 必要なnode_modulesのみ含まれる
#
# --chown指定理由：
# → COPY時点で所有者を変える（高速 & 安全）
COPY --from=build --chown=nextjs:nodejs /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static

# 念のため全体を再chown
# → CI / Docker差異 / bind mount事故対策
RUN chown -R nextjs:nodejs /app

# 実行ユーザーを非rootへ
USER nextjs

EXPOSE 3000

# Next.js standalone server用設定
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# server.jsはstandalone出力に含まれるエントリポイント
CMD ["node", "server.js"]
