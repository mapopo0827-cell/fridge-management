#!/usr/bin/env bash
set -Eeuo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
INFRA_DIR="${SCRIPT_DIR}"
COMPOSE_FILE="${INFRA_DIR}/docker-compose.prod.yml"
INFRA_ENV_FILE="${INFRA_DIR}/.env"

STATE_ROOT="${DEPLOY_STATE_DIR:-/opt/fridge-management/state}"
RELEASES_DIR="${DEPLOY_RELEASES_DIR:-/opt/fridge-management/releases}"
LOCK_FILE="${STATE_ROOT}/deploy.lock"
CURRENT_FILE="${STATE_ROOT}/current_release"
PREVIOUS_FILE="${STATE_ROOT}/previous_release"
LAST_RESULT_FILE="${STATE_ROOT}/last_result"

AWS_REGION_DEFAULT="${AWS_REGION:-ap-northeast-1}"
KEEP_RELEASES_DEFAULT=3

log() {
  printf '[%s] %s\n' "$(date -u +"%Y-%m-%dT%H:%M:%SZ")" "$*"
}

usage() {
  cat <<EOF
Usage:
  deploy.sh deploy --release-id <id> --app-image <uri> --frontend-image <uri>
  deploy.sh rollback [--release-id <id>]
  deploy.sh status
EOF
}

require_command() {
  for cmd in "$@"; do
    command -v "${cmd}" >/dev/null 2>&1 || {
      log "ERROR: missing command: ${cmd}"
      exit 1
    }
  done
}

ensure_dirs() {
  mkdir -p "${STATE_ROOT}" "${RELEASES_DIR}"
}

acquire_lock() {
  exec 200>"${LOCK_FILE}"
  flock -n 200 || {
    log "ERROR: another deploy is running"
    exit 1
  }
}

read_state_value() {
  [[ -f "$1" ]] && tr -d '\n' <"$1" || true
}

write_state_value() {
  local file="$1"
  local value="$2"
  tmp="$(mktemp "${STATE_ROOT}/tmp.XXXXXX")"
  echo "${value}" > "${tmp}"
  mv "${tmp}" "${file}"
}

release_env_path() {
  echo "${RELEASES_DIR}/$1.env"
}

create_release_env() {
  local release_id="$1"
  cat > "$(release_env_path "${release_id}")" <<EOF
RELEASE_ID=${release_id}
APP_IMAGE=$2
FRONTEND_IMAGE=$3
QUEUE_IMAGE=$4
DEPLOYED_AT=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
EOF
}

ecr_registry_from_image() {
  echo "${1%%/*}"
}

ecr_login() {
  local registry
  registry="$(ecr_registry_from_image "$1")"
  aws ecr get-login-password --region "$2" | \
    docker login --username AWS --password-stdin "${registry}"
}

compose() {
  local env_file="$1"
  shift
  docker compose \
    --env-file "${INFRA_ENV_FILE}" \
    --env-file "${env_file}" \
    -f "${COMPOSE_FILE}" "$@"
}

healthcheck() {
  local env_file="$1"

  log "healthcheck start"

  compose "${env_file}" ps || {
    log "ERROR: compose ps failed"
    return 1
  }

  for svc in app frontend queue nginx; do
    if ! compose "${env_file}" ps --services --filter "status=running" | grep -qx "$svc"; then
      log "ERROR: service not running: $svc"
      return 1
    fi
  done

  log "healthcheck OK"
}

deploy_release() {
  local release_id="$1"
  local env_file
  env_file="$(release_env_path "${release_id}")"

  log "pull images"
  compose "${env_file}" pull app frontend queue

  log "start containers"
  compose "${env_file}" up -d --remove-orphans app frontend queue nginx

  healthcheck "${env_file}"
}

run_deploy() {
  local release_id="" app_image="" frontend_image="" queue_image=""
  queue_image_default=""

  while [[ $# -gt 0 ]]; do
    case "$1" in
      --release-id) release_id="$2"; shift 2;;
      --app-image) app_image="$2"; shift 2;;
      --frontend-image) frontend_image="$2"; shift 2;;
      --queue-image) queue_image="$2"; shift 2;;
      *) log "ERROR: unknown option $1"; exit 1;;
    esac
  done

  [[ -z "$release_id" || -z "$app_image" || -z "$frontend_image" ]] && {
    log "ERROR: missing required params"
    exit 1
  }

  queue_image="${queue_image:-$app_image}"

  current="$(read_state_value "$CURRENT_FILE" || true)"

  if [[ "$current" == "$release_id" ]]; then
    log "already deployed"
    return 0
  fi

  log "ecr login"
  ecr_login "$app_image" "$AWS_REGION_DEFAULT"

  create_release_env "$release_id" "$app_image" "$frontend_image" "$queue_image"

  if deploy_release "$release_id"; then
    write_state_value "$PREVIOUS_FILE" "$current"
    write_state_value "$CURRENT_FILE" "$release_id"
    write_state_value "$LAST_RESULT_FILE" "SUCCESS:$release_id"

    log "deploy success: $release_id"
    return 0
  fi

  log "deploy failed: $release_id"

  # rollback
  if [[ -n "$current" ]]; then
    log "rollback to $current"
    if deploy_release "$current"; then
      write_state_value "$LAST_RESULT_FILE" "FAILED:$release_id:rolledback"
    else
      write_state_value "$LAST_RESULT_FILE" "FAILED:$release_id:rollback_failed"
    fi
  fi

  return 1
}

run_rollback() {
  local target="$1"
  [[ -z "$target" ]] && {
    log "ERROR: no rollback target"
    exit 1
  }

  deploy_release "$target"
  write_state_value "$CURRENT_FILE" "$target"
  write_state_value "$LAST_RESULT_FILE" "ROLLBACK:$target"
}

show_status() {
  echo "current=$(read_state_value "$CURRENT_FILE")"
  echo "previous=$(read_state_value "$PREVIOUS_FILE")"
  echo "last=$(read_state_value "$LAST_RESULT_FILE")"
}

main() {
  require_command bash docker aws flock grep

  ensure_dirs
  acquire_lock

  case "${1:-}" in
    deploy) shift; run_deploy "$@";;
    rollback) shift; run_rollback "$1";;
    status) show_status;;
    *) usage; exit 1;;
  esac
}

main "$@"
