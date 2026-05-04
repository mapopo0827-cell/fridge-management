FROM php:8.4-fpm-bookworm AS base

WORKDIR /var/www/html

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends \
    ca-certificates \
    git \
    libfreetype6-dev \
    libjpeg62-turbo-dev \
    libpng-dev \
    libpq-dev \
    libwebp-dev \
    libzip-dev \
    unzip \
    $PHPIZE_DEPS; \
    docker-php-ext-configure gd --with-freetype --with-jpeg --with-webp; \
    docker-php-ext-install -j"$(nproc)" pdo_pgsql zip bcmath opcache gd; \
    pecl install redis; \
    docker-php-ext-enable redis opcache; \
    apt-get purge -y --auto-remove -o APT::AutoRemove::RecommendsImportant=false $PHPIZE_DEPS; \
    rm -rf /var/lib/apt/lists/* /tmp/pear

COPY infra/php/php.ini /usr/local/etc/php/conf.d/99-custom.ini

FROM base AS dev

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer

RUN set -eux; \
    apt-get update; \
    apt-get install -y --no-install-recommends $PHPIZE_DEPS; \
    pecl install xdebug; \
    docker-php-ext-enable xdebug; \
    apt-get purge -y --auto-remove $PHPIZE_DEPS; \
    rm -rf /var/lib/apt/lists/*

ENV APP_ENV=local \
    COMPOSER_ALLOW_SUPERUSER=1

CMD ["php-fpm", "-F"]

FROM base AS build

COPY --from=composer:2 /usr/bin/composer /usr/local/bin/composer
COPY backend/composer.json backend/composer.lock ./

RUN composer install \
    --no-dev \
    --no-interaction \
    --no-ansi \
    --prefer-dist \
    --no-scripts \
    --optimize-autoloader

COPY backend/ .

RUN composer dump-autoload --optimize --classmap-authoritative

FROM base AS prod

ENV APP_ENV=production

COPY backend/ .
COPY --from=build /var/www/html/vendor /var/www/html/vendor
COPY infra/php/entrypoint.sh /entrypoint.sh

RUN chmod +x /entrypoint.sh \
    && mkdir -p \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

USER www-data

ENTRYPOINT ["/entrypoint.sh"]
CMD ["php-fpm", "-F"]
