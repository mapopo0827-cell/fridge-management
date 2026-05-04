# =========================================================
# base
# =========================================================
FROM node:20-alpine AS base

WORKDIR /app

# pnpm有効化（Node20標準）
RUN corepack enable


# =========================================================
# deps（依存解決専用）
# =========================================================
FROM base AS deps

# lockファイルのみコピー（キャッシュ最大化）
COPY frontend/package.json frontend/pnpm-lock.yaml frontend/pnpm-workspace.yaml ./

# pnpmキャッシュ活用
RUN --mount=type=cache,id=pnpm,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile


# =========================================================
# dev（開発環境）
# =========================================================
FROM base AS dev

# entrypoint
COPY infra/node/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

ENV NODE_ENV=development
ENV HOSTNAME="0.0.0.0"

EXPOSE 3000

ENTRYPOINT ["entrypoint.sh"]
CMD ["pnpm", "dev", "--hostname", "0.0.0.0", "--port", "3000"]


# =========================================================
# build（本番ビルド）
# =========================================================
FROM base AS build

# 依存コピー
COPY --from=deps /app/node_modules ./node_modules

# ソース
COPY frontend/ .

ENV NEXT_TELEMETRY_DISABLED=1

# standaloneビルド
RUN pnpm build


# =========================================================
# prod（本番実行）
# =========================================================
FROM node:20-alpine AS prod

WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# -------------------------
# 🔴 ユーザー設計
# -------------------------
USER root

# 既存groupを使う（node groupは最初から存在する）
# → group衝突回避
RUN id -u nextjs 2>/dev/null || adduser -S nextjs -u 1001 -G node

# -------------------------
# 🔴 ファイル配置
# -------------------------
# standalone構成をそのまま配置
COPY --from=build --chown=nextjs:node /app/public ./public
COPY --from=build --chown=nextjs:node /app/.next/standalone ./
COPY --from=build --chown=nextjs:node /app/.next/static ./.next/static

# 念のため（環境差異吸収）
RUN chown -R nextjs:node /app

# -------------------------
# 🔴 実行ユーザー
# -------------------------
USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Next standalone起動
CMD ["node", "server.js"]
