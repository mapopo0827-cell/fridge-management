# ---------- base ----------
# PHP実行基盤
# bookworm（Debian）を選ぶ理由：
# - Alpineよりglibc互換性が高くトラブルが少ない
# - 拡張のビルド安定性が高い（実務ではこちらが主流）
FROM php:8.4-fpm-bookworm AS base

# Laravelのルートディレクトリ
WORKDIR /var/www/html

# -------------------------
# 🔴 PHP拡張のインストール
# -------------------------
RUN set -eux; \
    # パッケージ更新
    apt-get update; \
    \
    # 必須ライブラリ
    apt-get install -y --no-install-recommends \
    ca-certificates \            # HTTPS通信
libpq-dev \                  # PostgreSQL
libzip-dev \                 # zip拡張
unzip \                      # composer展開
git \                        # composer依存取得
libpng-dev \                 # GD用
libjpeg62-turbo-dev \        # GD用
libwebp-dev \                # GD用
libfreetype6-dev \           # GD用
$PHPIZE_DEPS; \              # PHP拡張ビルド用
\
# GD拡張の設定（画像処理）
docker-php-ext-configure gd \
    --with-freetype \
    --with-jpeg \
    --with-webp; \
    \
    # PHP拡張インストール（並列ビルドで高速化）
    docker-php-ext-install -j"$(nproc)" \
    pdo_pgsql \   # PostgreSQL接続
zip \         # zip処理
bcmath \      # 数値計算（Laravelで多用）
opcache \     # 本番必須（高速化）
gd; \
    \
    # Redis（キャッシュ/セッション）
    pecl install redis; \
    docker-php-ext-enable redis opcache; \
    \
    # 不要パッケージ削除（イメージ軽量化）
    apt-get purge -y --auto-remove \
    -o APT::AutoRemove::RecommendsImportant=false $PHPIZE_DEPS; \
    \
    # キャッシュ削除
    rm -rf /var/lib/apt/lists/* /tmp/pear

# PHP設定上書き（メモリ・opcache等）
COPY infra/php/php.ini /usr/local/etc/php/conf.d/99-custom.ini


# ---------- vendor (optimized) ----------
# composer依存だけをビルドする専用ステージ
# → キャッシュ効率最大化（最重要）
FROM composer:2 AS vendor

WORKDIR /app

# lockファイルのみコピー（変更頻度低）
COPY backend/composer.json backend/composer.lock ./

# 本番用インストール
RUN composer install \
    --no-dev \              # dev依存除外
--no-interaction \      # CI対応
--no-ansi \
    --prefer-dist \         # zip優先（高速）
--no-scripts            # scriptsは後で実行

# アプリコードコピー
COPY backend/ .

# オートロード最適化（パフォーマンス向上）
RUN composer dump-autoload --optimize


# ---------- dev ----------
# 開発環境（デバッグ重視）
FROM base AS dev

# composerを使えるようにする
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

RUN set -eux; \
    apt-get update; \
    # 開発用のみ（本番には絶対入れない）
    apt-get install -y --no-install-recommends $PHPIZE_DEPS; \
    \
    # デバッグツール
    pecl install xdebug; \
    docker-php-ext-enable xdebug; \
    \
    # 不要削除
    apt-get purge -y --auto-remove $PHPIZE_DEPS; \
    rm -rf /var/lib/apt/lists/*

ENV APP_ENV=local
ENV COMPOSER_ALLOW_SUPERUSER=1

# ソースを直接マウント前提（dev）
COPY backend/ .

# フォアグラウンド起動（Docker標準）
CMD ["php-fpm", "-F"]


# ---------- prod ----------
# 本番環境（最小・安全・高速）
FROM base AS prod

ENV APP_ENV=production

# -------------------------
# 🔴 アプリコード
# -------------------------
# vendorは別ステージからコピーするので、
# ここではコードのみ
COPY backend/ .

# -------------------------
# 🔴 vendor
# -------------------------
# build済みvendorをコピー
# → composerを本番に入れない（セキュリティ）
COPY --from=vendor /app/vendor /var/www/html/vendor

# -------------------------
# 🔴 entrypoint
# -------------------------
# マイグレーション・キャッシュ生成などを書く想定
COPY infra/php/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# -------------------------
# 🔴 Laravel必須ディレクトリ
# -------------------------
# これをやらないと本番で落ちる
RUN mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache

# -------------------------
# 🔴 権限設計（超重要）
# -------------------------
# www-dataで実行する理由：
# - nginxとユーザーを揃える
# - root実行を防ぐ（セキュリティ）
USER www-data
RUN chown -R www-data:www-data \
    storage \
    bootstrap/cache

ENTRYPOINT ["/entrypoint.sh"]

# php-fpmをフォアグラウンドで起動
CMD ["php-fpm", "-F"]
