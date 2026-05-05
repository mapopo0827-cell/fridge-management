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
  deploy.sh deploy --release-id <id> --app-image <uri> --frontend-image <uri> [--queue-image <uri>] [--aws-region <region>] [--keep-releases <n>]
  deploy.sh rollback [--release-id <id>] [--aws-region <region>]
  deploy.sh status
EOF
}

require_command() {
  local cmd
  for cmd in "$@"; do
    if ! command -v "${cmd}" >/dev/null 2>&1; then
      log "ERROR: command not found: ${cmd}"
      exit 1
    fi
  done
}

ensure_dirs() {
  mkdir -p "${STATE_ROOT}" "${RELEASES_DIR}"
}

acquire_lock() {
  exec 200>"${LOCK_FILE}"
  if ! flock -n 200; then
    log "ERROR: another deploy process is running"
    exit 1
  fi
}

read_state_value() {
  local file_path="$1"
  if [[ -f "${file_path}" ]]; then
    tr -d '\n' <"${file_path}"
  fi
}

write_state_value() {
  local file_path="$1"
  local value="$2"
  local tmp
  tmp="$(mktemp "${STATE_ROOT}/tmp.XXXXXX")"
  printf '%s\n' "${value}" >"${tmp}"
  mv "${tmp}" "${file_path}"
}

release_env_path() {
  local release_id="$1"
  printf '%s/%s.env\n' "${RELEASES_DIR}" "${release_id}"
}

create_release_env() {
  local release_id="$1"
  local app_image="$2"
  local frontend_image="$3"
  local queue_image="$4"
  local path
  path="$(release_env_path "${release_id}")"

  cat >"${path}" <<EOF
RELEASE_ID=${release_id}
APP_IMAGE=${app_image}
FRONTEND_IMAGE=${frontend_image}
QUEUE_IMAGE=${queue_image}
DEPLOYED_AT=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
EOF
}

ecr_registry_from_image() {
  local image_uri="$1"
  printf '%s\n' "${image_uri%%/*}"
}

ecr_login() {
  local image_uri="$1"
  local region="$2"
  local registry
  registry="$(ecr_registry_from_image "${image_uri}")"

  aws ecr get-login-password --region "${region}" | docker login --username AWS --password-stdin "${registry}"
}

compose_cmd() {
  local release_env="$1"
  shift
  docker compose --env-file "${INFRA_ENV_FILE}" --env-file "${release_env}" -f "${COMPOSE_FILE}" "$@"
}

assert_service_running() {
  local release_env="$1"
  local service="$2"
  if ! compose_cmd "${release_env}" ps --services --filter status=running | grep -qx "${service}"; then
    log "ERROR: service is not running: ${service}"
    return 1
  fi
}

deploy_release() {
  local release_id="$1"
  local release_env
  release_env="$(release_env_path "${release_id}")"

  compose_cmd "${release_env}" pull app frontend queue
  compose_cmd "${release_env}" up -d --remove-orphans app frontend queue nginx

  assert_service_running "${release_env}" app
  assert_service_running "${release_env}" frontend
  assert_service_running "${release_env}" queue
  assert_service_running "${release_env}" nginx
}

cleanup_old_releases() {
  local keep_releases="$1"
  mapfile -t old_files < <(ls -1t "${RELEASES_DIR}"/*.env 2>/dev/null | tail -n +$((keep_releases + 1)) || true)
  if [[ "${#old_files[@]}" -gt 0 ]]; then
    rm -f "${old_files[@]}"
  fi
}

prune_images() {
  docker image prune -af --filter "until=168h" >/dev/null 2>&1 || true
}

run_deploy() {
  local release_id=""
  local app_image=""
  local frontend_image=""
  local queue_image=""
  local aws_region="${AWS_REGION_DEFAULT}"
  local keep_releases="${KEEP_RELEASES_DEFAULT}"

  while [[ "$#" -gt 0 ]]; do
    case "$1" in
      --release-id)
        release_id="$2"
        shift 2
        ;;
      --app-image)
        app_image="$2"
        shift 2
        ;;
      --frontend-image)
        frontend_image="$2"
        shift 2
        ;;
      --queue-image)
        queue_image="$2"
        shift 2
        ;;
      --aws-region)
        aws_region="$2"
        shift 2
        ;;
      --keep-releases)
        keep_releases="$2"
        shift 2
        ;;
      *)
        log "ERROR: unknown option: $1"
        usage
        exit 1
        ;;
    esac
  done

  if [[ -z "${release_id}" || -z "${app_image}" || -z "${frontend_image}" ]]; then
    log "ERROR: release-id, app-image and frontend-image are required"
    usage
    exit 1
  fi

  if [[ -z "${queue_image}" ]]; then
    queue_image="${app_image}"
  fi

  local current_release previous_release
  current_release="$(read_state_value "${CURRENT_FILE}")"
  previous_release="$(read_state_value "${PREVIOUS_FILE}")"

  if [[ "${current_release}" == "${release_id}" ]]; then
    log "release ${release_id} is already active. no-op"
    write_state_value "${LAST_RESULT_FILE}" "SUCCESS:${release_id}:noop"
    return 0
  fi

  create_release_env "${release_id}" "${app_image}" "${frontend_image}" "${queue_image}"
  log "logging in to ECR"
  ecr_login "${app_image}" "${aws_region}"

  log "deploying release ${release_id}"
  if deploy_release "${release_id}"; then
    if [[ -n "${current_release}" ]]; then
      write_state_value "${PREVIOUS_FILE}" "${current_release}"
    fi
    write_state_value "${CURRENT_FILE}" "${release_id}"
    write_state_value "${LAST_RESULT_FILE}" "SUCCESS:${release_id}:deploy"
    cleanup_old_releases "${keep_releases}"
    prune_images
    log "deploy succeeded: ${release_id}"
    return 0
  fi

  log "deploy failed for ${release_id}"
  if [[ -n "${current_release}" && -f "$(release_env_path "${current_release}")" ]]; then
    log "rolling back to ${current_release}"
    if deploy_release "${current_release}"; then
      write_state_value "${LAST_RESULT_FILE}" "FAILED:${release_id}:rolledback:${current_release}"
      log "rollback succeeded: ${current_release}"
    else
      write_state_value "${LAST_RESULT_FILE}" "FAILED:${release_id}:rollback_failed:${current_release}"
      log "ERROR: rollback failed: ${current_release}"
    fi
  else
    write_state_value "${LAST_RESULT_FILE}" "FAILED:${release_id}:no_previous_release"
    log "no previous release available"
  fi

  return 1
}

run_rollback() {
  local target_release=""
  local aws_region="${AWS_REGION_DEFAULT}"

  while [[ "$#" -gt 0 ]]; do
    case "$1" in
      --release-id)
        target_release="$2"
        shift 2
        ;;
      --aws-region)
        aws_region="$2"
        shift 2
        ;;
      *)
        log "ERROR: unknown option: $1"
        usage
        exit 1
        ;;
    esac
  done

  local current_release previous_release
  current_release="$(read_state_value "${CURRENT_FILE}")"
  previous_release="$(read_state_value "${PREVIOUS_FILE}")"

  if [[ -z "${target_release}" ]]; then
    target_release="${previous_release}"
  fi

  if [[ -z "${target_release}" ]]; then
    log "ERROR: no rollback target"
    exit 1
  fi

  local target_env
  target_env="$(release_env_path "${target_release}")"
  if [[ ! -f "${target_env}" ]]; then
    log "ERROR: rollback target release not found: ${target_release}"
    exit 1
  fi

  local app_image
  app_image="$(grep -E '^APP_IMAGE=' "${target_env}" | sed 's/^APP_IMAGE=//')"
  ecr_login "${app_image}" "${aws_region}"

  log "rolling back to ${target_release}"
  deploy_release "${target_release}"

  if [[ -n "${current_release}" && "${current_release}" != "${target_release}" ]]; then
    write_state_value "${PREVIOUS_FILE}" "${current_release}"
  fi
  write_state_value "${CURRENT_FILE}" "${target_release}"
  write_state_value "${LAST_RESULT_FILE}" "SUCCESS:${target_release}:rollback"
  log "rollback succeeded: ${target_release}"
}

show_status() {
  local current_release previous_release last_result
  current_release="$(read_state_value "${CURRENT_FILE}")"
  previous_release="$(read_state_value "${PREVIOUS_FILE}")"
  last_result="$(read_state_value "${LAST_RESULT_FILE}")"

  printf 'current_release=%s\n' "${current_release}"
  printf 'previous_release=%s\n' "${previous_release}"
  printf 'last_result=%s\n' "${last_result}"
}

main() {
  require_command bash docker aws flock grep sed ls tail
  ensure_dirs
  acquire_lock

  if [[ ! -f "${INFRA_ENV_FILE}" ]]; then
    log "ERROR: infra env file not found: ${INFRA_ENV_FILE}"
    exit 1
  fi

  local command="${1:-}"
  shift || true

  case "${command}" in
    deploy)
      run_deploy "$@"
      ;;
    rollback)
      run_rollback "$@"
      ;;
    status)
      show_status
      ;;
    *)
      usage
      exit 1
      ;;
  esac
}

main "$@"