# ============================================================
# PHP-FPM multi-stage build
# ============================================================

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

# ---------- vendor ----------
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
RUN composer install \
    --no-dev \
    --no-interaction \
    --no-ansi \
    --prefer-dist \
    --optimize-autoloader

# ---------- dev ----------
FROM base AS dev

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends $PHPIZE_DEPS; \
    pecl install xdebug; \
    docker-php-ext-enable xdebug; \
    apt-get purge -y --auto-remove \
    -o APT::AutoRemove::RecommendsImportant=false $PHPIZE_DEPS; \
    rm -rf /var/lib/apt/lists/* /tmp/pear

ENV APP_ENV=local
ENV COMPOSER_ALLOW_SUPERUSER=1

CMD ["php-fpm", "-F"]

# ---------- prod ----------
FROM base AS prod

COPY infra/php/php.prod.ini /usr/local/etc/php/conf.d/99-custom.ini

ENV APP_ENV=production

COPY backend/ .
COPY --from=vendor /app/vendor /var/www/html/vendor

RUN set -eux; \
    mkdir -p storage/framework/{cache,sessions,views} storage/logs bootstrap/cache; \
    chown -R www-data:www-data storage bootstrap/cache; \
    chmod -R ug+rwX storage bootstrap/cache

USER www-data
CMD ["php-fpm", "-F"]
