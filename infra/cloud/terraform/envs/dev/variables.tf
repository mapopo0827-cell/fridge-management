# ----------------------------
# 基本設定（環境識別）
# ----------------------------

variable "aws_region" {
  description = "AWS region for dev environment."
  type        = string
  default     = "ap-northeast-1"
  # 固定リージョンにすることで環境差分を排除
}

variable "project" {
  description = "Project identifier."
  type        = string
  default     = "fridge-management"
  # 全リソースの命名・タグの基準
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"
  # dev/stg/prod をコード分離せず変数で制御
}

# ----------------------------
# ネットワーク（既存VPC前提）
# ----------------------------

variable "vpc_id" {
  description = "VPC ID where EC2 and security group are created."
  type        = string
  # 既存VPCにデプロイする設計（ネットワークは別管理）
}

variable "subnet_id" {
  description = "Public subnet ID for EC2 instance placement."
  type        = string
  # EC2はパブリックサブネットに配置（CloudFront経由前提）
}

# ----------------------------
# Compute（EC2）
# ----------------------------

variable "ami_id" {
  description = "AMI ID for EC2 instance."
  type        = string
  # Docker実行前提のベースAMI（OS固定が重要）
}

variable "instance_type" {
  description = "EC2 instance type for app host."
  type        = string
  default     = "t3.medium"
  # dev環境はコストと性能バランス重視
}

variable "key_name" {
  description = "Optional EC2 key pair name. Session Manager is the primary access method."
  type        = string
  default     = null
  # SSH禁止設計（SSM運用前提）
}

# ----------------------------
# Observability / Logging
# ----------------------------

variable "enable_cloudwatch_logs" {
  description = "Attach minimum CloudWatch Logs write permissions to EC2 role."
  type        = bool
  default     = true
  # ログ収集は運用必須（無効化しない設計）
}

# ----------------------------
# Storage Access Control
# ----------------------------

variable "enable_app_storage_access" {
  description = "Allow EC2 workload read/write access to private app storage bucket."
  type        = bool
  default     = true
  # S3アクセス権を明示制御（最小権限のスイッチ）
}

# ----------------------------
# DNS / Route53
# ----------------------------

variable "route53_zone_name" {
  description = "Public Route53 hosted zone name (for example: example.com)."
  type        = string
  # 既存ドメイン前提（Terraformでゾーン管理しない）
}

variable "app_domain_name" {
  description = "Application FQDN served by CloudFront and managed in Route53."
  type        = string
  # CloudFront公開ドメイン
}

# ----------------------------
# Bootstrap（EC2初期化）
# ----------------------------

variable "compose_config_bucket_name" {
  description = "S3 bucket storing docker-compose.prod.yml for bootstrap."
  type        = string
  # EC2起動時にdocker-composeを取得する設計
}

variable "compose_config_key" {
  description = "S3 object key for docker-compose.prod.yml."
  type        = string
  default     = "docker-compose.prod.yml"
  # 環境別ファイルに分離できる余地あり
}

# ----------------------------
# CloudFront
# ----------------------------

variable "origin_shield_region" {
  description = "CloudFront Origin Shield region."
  type        = string
  default     = "ap-northeast-1"
  # オリジン負荷軽減・キャッシュ最適化
}

variable "cloudfront_price_class" {
  description = "CloudFront price class."
  type        = string
  default     = "PriceClass_200"
  # コストと配信エリアのバランス設定
}

# ----------------------------
# Security Group Control
# ----------------------------

variable "enable_admin_sg" {
  description = "Enable admin security group for SSM Session Manager."
  type        = bool
  default     = true
  # SSM運用を前提にした管理アクセス制御
}

# ----------------------------
# S3（アップロードバケット）
# ----------------------------

variable "s3_bucket_name_prefix" {
  description = "Prefix for S3 bucket name. Random suffix is appended by module."
  type        = string
  # グローバルユニーク性確保のためsuffixはmodule側で付与
}
