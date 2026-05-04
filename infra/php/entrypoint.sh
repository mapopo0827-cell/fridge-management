#!/bin/sh
set -e

echo "[entrypoint] warming cache..."

php artisan config:clear
php artisan route:clear
php artisan view:clear

php artisan config:cache
php artisan route:cache
php artisan view:cache

echo "[entrypoint] starting app..."

exec "$@"
