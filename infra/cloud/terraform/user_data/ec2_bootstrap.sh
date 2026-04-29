#!/bin/bash
set -euxo pipefail

# Host bootstrap only: install runtime and start containers from external compose file.
dnf update -y

dnf install -y docker awscli nginx
systemctl enable docker
systemctl start docker

dnf install -y docker-compose-plugin

mkdir -p /opt/app
aws s3 cp s3://${compose_config_bucket}/${compose_config_key} /opt/app/docker-compose.prod.yml

cat >/etc/nginx/conf.d/app.conf <<'NGINX_CONF'
server {
  listen 80;
  server_name _;

  if ($http_x_origin_verify != "${origin_verify_header_value}") {
    return 403;
  }

  location /api/ {
    proxy_pass http://127.0.0.1:8000/;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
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

rm -f /etc/nginx/conf.d/default.conf
nginx -t
systemctl enable nginx
systemctl restart nginx

cd /opt/app
docker compose -f docker-compose.prod.yml up -d

# Operations must use SSM Session Manager, not SSH.
systemctl start amazon-ssm-agent || true
systemctl enable amazon-ssm-agent || true
