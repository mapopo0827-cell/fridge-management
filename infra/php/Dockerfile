# ---------- base ----------
FROM php:8.4-fpm-bookworm AS base

WORKDIR /var/www/html

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends \
    ca-certificates \
    libpq-dev \
    libzip-dev \
    unzip \
    git \
    libpng-dev \
    libjpeg62-turbo-dev \
    libwebp-dev \
    libfreetype6-dev \
    $PHPIZE_DEPS; \
    \
    docker-php-ext-configure gd \
    --with-freetype \
    --with-jpeg \
    --with-webp; \
    \
    docker-php-ext-install -j"$(nproc)" \
    pdo_pgsql \
    zip \
    bcmath \
    opcache \
    gd; \
    \
    pecl install redis; \
    docker-php-ext-enable redis opcache; \
    \
    apt-get purge -y --auto-remove \
    -o APT::AutoRemove::RecommendsImportant=false $PHPIZE_DEPS; \
    rm -rf /var/lib/apt/lists/* /tmp/pear

COPY infra/php/php.ini /usr/local/etc/php/conf.d/99-custom.ini


# ---------- vendor (optimized) ----------
FROM composer:2 AS vendor

WORKDIR /app

COPY backend/composer.json backend/composer.lock ./

RUN composer install \
    --no-dev \
    --no-interaction \
    --no-ansi \
    --prefer-dist \
    --no-scripts

COPY backend/ .

RUN composer dump-autoload --optimize


# ---------- dev ----------
FROM base AS dev

# composer
COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends $PHPIZE_DEPS; \
    pecl install xdebug; \
    docker-php-ext-enable xdebug; \
    apt-get purge -y --auto-remove $PHPIZE_DEPS; \
    rm -rf /var/lib/apt/lists/*

ENV APP_ENV=local
ENV COMPOSER_ALLOW_SUPERUSER=1

COPY backend/ .

CMD ["php-fpm", "-F"]


# ---------- prod ----------
FROM base AS prod

ENV APP_ENV=production

# アプリコード
COPY backend/ .

# vendor
COPY --from=vendor /app/vendor /var/www/html/vendor

# entrypoint
COPY infra/docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# ディレクトリ準備
RUN mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache

# セキュリティ：non-root実行
USER www-data

ENTRYPOINT ["/entrypoint.sh"]
CMD ["php-fpm", "-F"]