#!/bin/sh
set -e

echo "[entrypoint] fixing permissions..."

chown -R www-data:www-data storage bootstrap/cache
chmod -R ug+rwX storage bootstrap/cache

echo "[entrypoint] warming cache..."

php artisan config:cache || true
php artisan route:cache || true
php artisan view:cache || true

echo "[entrypoint] starting app..."

exec "$@"
