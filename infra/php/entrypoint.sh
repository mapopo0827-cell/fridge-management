#!/bin/sh
set -eu

wait_for_tcp() {
	host="$1"
	port="$2"
	label="$3"
	timeout="${4:-60}"
	i=0

	until php -r "exit(@fsockopen('${host}', (int) '${port}') ? 0 : 1);" >/dev/null 2>&1; do
		i=$((i + 1))
		if [ "$i" -ge "$timeout" ]; then
			echo "[entrypoint] timeout waiting for ${label} (${host}:${port})"
			exit 1
		fi
		echo "[entrypoint] waiting for ${label} (${host}:${port})"
		sleep 1
	done
}

if [ -n "${DB_HOST:-}" ] && [ -n "${DB_PORT:-}" ]; then
	wait_for_tcp "$DB_HOST" "$DB_PORT" "database" "90"
fi

if [ -n "${REDIS_HOST:-}" ] && [ -n "${REDIS_PORT:-}" ]; then
	wait_for_tcp "$REDIS_HOST" "$REDIS_PORT" "redis" "60"
fi

if [ "${APP_ENV:-production}" = "production" ]; then
	php artisan config:clear || true
	php artisan route:clear || true
	php artisan view:clear || true

	php artisan config:cache || true
	php artisan route:cache || true
	php artisan view:cache || true
fi

exec "$@"
