#!/bin/bash
set -euxo pipefail

# ============================================================
# EC2 Bootstrap Script (Docker + Nginx + SSM)
# ============================================================
# ■ 役割
# - EC2起動時の最小構成セットアップ
# - アプリ本体はDocker Composeで外部管理
#
# ■ 設計思想
# - AMIは汎用、アプリは外部定義（S3 compose）
# - インフラとアプリを分離してデプロイ可能にする
# - SSHではなくSSM運用を前提
# ============================================================

# ------------------------------------------------------------
# OS update
# ------------------------------------------------------------
# ■ 目的
# - 初回起動時のセキュリティパッチ適用
# - パッケージ依存問題の回避
dnf update -y

# ------------------------------------------------------------
# Runtime dependencies
# ------------------------------------------------------------
# ■ 目的
# - Docker: アプリ実行環境
# - AWS CLI: S3からcompose取得
# - Nginx: リバースプロキシ
dnf install -y docker awscli nginx

systemctl enable docker
systemctl start docker

# Docker Compose plugin install (modern compose v2)
dnf install -y docker-compose-plugin

# ------------------------------------------------------------
# Application directory setup
# ------------------------------------------------------------
# ■ 目的
# - アプリ設定ファイル配置先
# - Docker Composeの実行基盤
mkdir -p /opt/app

# ------------------------------------------------------------
# Fetch docker-compose from S3
# ------------------------------------------------------------
# ■ 重要設計
# - アプリ構成をTerraformから分離
# - 再デプロイ時にEC2再構築不要
#
# ■ 注意
# - IAM権限（s3:GetObject）が必須
aws s3 cp s3://${compose_config_bucket}/${compose_config_key} /opt/app/docker-compose.prod.yml

# ------------------------------------------------------------
# Nginx reverse proxy configuration
# ------------------------------------------------------------
# ■ 役割
# - CloudFront → EC2へのHTTP中継
# - APIとWebフロントのルーティング制御
#
# ■ セキュリティ
# - X-Origin-Verify によるCloudFront以外の遮断
cat >/etc/nginx/conf.d/app.conf <<'NGINX_CONF'
server {
  listen 80;
  server_name _;

  # ----------------------------------------------------------
  # Origin verification (CloudFront only access control)
  # ----------------------------------------------------------
  # ■ 目的
  # - CloudFront以外からの直接アクセス遮断
  # - originへの直叩き防止
  if ($http_x_origin_verify != "${origin_verify_header_value}") {
    return 403;
  }

  # ----------------------------------------------------------
  # API routing (Laravel / backend)
  # ----------------------------------------------------------
  location /api/ {
    proxy_pass http://127.0.0.1:8000/;
    proxy_http_version 1.1;

    # preserve client context
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }

  # ----------------------------------------------------------
  # Frontend routing (Next.js / SPA)
  # ----------------------------------------------------------
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;

    # websocket support (Next.js HMR etc)
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";

    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;

    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
NGINX_CONF

# ------------------------------------------------------------
# Replace default nginx config
# ------------------------------------------------------------
# ■ 目的
# - 意図しないデフォルトページ公開防止
rm -f /etc/nginx/conf.d/default.conf

# ------------------------------------------------------------
# Validate and restart nginx
# ------------------------------------------------------------
# ■ 重要
# - 起動失敗時はEC2が死ぬため構文チェック必須
nginx -t
systemctl enable nginx
systemctl restart nginx

# ------------------------------------------------------------
# Start application containers
# ------------------------------------------------------------
# ■ 役割
# - docker-composeでアプリ起動
# - EC2はホストのみ、アプリは完全コンテナ管理
cd /opt/app
docker compose -f docker-compose.prod.yml up -d

# ------------------------------------------------------------
# Enable SSM Agent
# ------------------------------------------------------------
# ■ 設計思想
# - SSH完全廃止
# - 運用アクセスはSSMに統一
#
# ■ 注意
# - 失敗してもEC2は継続起動（|| true）
systemctl start amazon-ssm-agent || true
systemctl enable amazon-ssm-agent || true
