#!/usr/bin/env bash
set -Eeuo pipefail

# ■ 固定パス（SSMでも絶対ブレない）
BASE_DIR="/opt/fridge-management"
INFRA_DIR="${BASE_DIR}/infra"

COMPOSE_FILE="${INFRA_DIR}/docker-compose.prod.yml"
INFRA_ENV_FILE="${INFRA_DIR}/.env"

STATE_ROOT="${BASE_DIR}/state"
RELEASES_DIR="${BASE_DIR}/releases"
LOCK_FILE="${STATE_ROOT}/deploy.lock"
CURRENT_FILE="${STATE_ROOT}/current_release"
PREVIOUS_FILE="${STATE_ROOT}/previous_release"
LAST_RESULT_FILE="${STATE_ROOT}/last_result"

AWS_REGION_DEFAULT="${AWS_REGION:-ap-northeast-1}"

log() {
  printf '[%s] %s\n' "$(date -u +"%Y-%m-%dT%H:%M:%SZ")" "$*"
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

compose() {
  local env_file="$1"
  shift
  docker compose \
    --env-file "${INFRA_ENV_FILE}" \
    --env-file "${env_file}" \
    -f "${COMPOSE_FILE}" "$@"
}

ecr_login() {
  local image="$1"
  local region="$2"

  local registry
  registry="${image%%/*}"

  aws ecr get-login-password --region "${region}" | \
    docker login --username AWS --password-stdin "${registry}"
}

healthcheck() {
  log "healthcheck start"

  # シンプルに「コンテナ起動してるか」だけ見る（安定重視）
  docker compose \
    --env-file "${INFRA_ENV_FILE}" \
    -f "${COMPOSE_FILE}" ps

  local services
  services=$(docker compose \
    --env-file "${INFRA_ENV_FILE}" \
    -f "${COMPOSE_FILE}" ps --services)

  for svc in app frontend queue nginx; do
    echo "${services}" | grep -qx "${svc}" || {
      log "ERROR: missing service: $svc"
      return 1
    }
  done

  log "healthcheck OK"
}

deploy_release() {
  local release_id="$1"
  local env_file
  env_file="$(release_env_path "${release_id}")"

  log "pull images"
  compose "${env_file}" pull

  log "start containers"
  compose "${env_file}" up -d --remove-orphans

  healthcheck
}

run_deploy() {
  local release_id="" app_image="" frontend_image="" queue_image=""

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

  current="$(read_state_value "$CURRENT_FILE")"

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

    log "deploy success"
    return 0
  fi

  log "deploy failed"

  if [[ -n "$current" ]]; then
    log "rollback to $current"
    deploy_release "$current" || true
  fi

  return 1
}

run_rollback() {
  local target="$1"
  [[ -z "$target" ]] && exit 1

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
    *) exit 1;;
  esac
}

main "$@"