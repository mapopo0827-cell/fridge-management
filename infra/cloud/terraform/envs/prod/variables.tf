# ============================================================
# Terraform Input Variables (PROD)
# ============================================================
# ■ 役割
# - このファイルは「外部から注入される設定値の定義」
# - ロジックではなく“変更可能な境界”のみを定義する
#
# ■ 重要ルール
# - ここにビジネスロジックを書かない
# - 環境ごとの差分は tfvars 側で管理する
# ============================================================

variable "aws_region" {
  description = "AWS region for prod environment."
  type        = string

  # ■ デフォルトは安全値
  # - tfvarsで上書き前提
  default     = "ap-northeast-1"
}

variable "project" {
  description = "Project identifier."

  # ■ 全リソース命名・タグの基準
  # - 変更すると全リソース名に影響するため注意
  type        = string
  default     = "fridge-management"
}

variable "environment" {
  description = "Deployment environment name."

  # ■ 非常に重要な識別子
  # - IAM / S3 / CloudWatch / DNS に影響
  # - prod/dev混在は事故原因になる
  type        = string
  default     = "prod"
}

# ============================================================
# Network Layer
# ============================================================

variable "vpc_id" {
  description = "VPC ID where EC2 and security group are created."

  # ■ 外部依存リソース
  # - Terraform管理外のVPCを前提とする設計
  type        = string
}

variable "subnet_id" {
  description = "Public subnet ID for EC2 instance placement."

  # ■ 注意
  # - public/privateの選択ミスは即死レベルの事故になる
  type        = string
}

# ============================================================
# Compute Image
# ============================================================

variable "ami_id" {
  description = "AMI ID for EC2 instance."

  # ■ 重要
  # - latest指定は禁止（再現性崩壊）
  # - 必ずバージョン固定AMIを使用
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type for app host."

  # ■ コスト・性能に直結
  # - t3.small = 小規模向け本番構成
  type        = string
  default     = "t3.medium"
}

# ============================================================
# Access Control
# ============================================================

variable "key_name" {
  description = "Optional EC2 key pair name. Session Manager is the primary access method."

  # ■ セキュリティ方針
  # - SSHは禁止推奨
  # - SSM Session Manager前提設計
  type        = string
  default     = null
}

# ============================================================
# Observability
# ============================================================

variable "enable_cloudwatch_logs" {
  description = "Attach minimum CloudWatch Logs write permissions to EC2 role."

  # ■ 本番推奨: true
  # - ログがない = 障害解析不能
  type        = bool
  default     = true
}

# ============================================================
# Storage Access
# ============================================================

variable "enable_app_storage_access" {
  description = "Allow EC2 workload read/write access to private app storage bucket."

  # ■ S3アクセス制御
  # - falseにするとアップロード機能が壊れる可能性あり
  type        = bool
  default     = true
}

# ============================================================
# DNS / Route53
# ============================================================

variable "route53_zone_name" {
  description = "Public Route53 hosted zone name (for example: example.com)."

  # ■ 既存DNS前提
  # - Terraformでzoneを作らない設計（事故防止）
  type        = string
}

variable "app_domain_name" {
  description = "Application FQDN served by CloudFront and managed in Route53 (for example: app.example.com)."

  # ■ 公開ドメイン
  # - CloudFrontと直結するため変更影響が大きい
  type        = string
}

# ============================================================
# Deployment Configuration
# ============================================================

variable "compose_config_bucket_name" {
  description = "S3 bucket storing docker-compose.prod.yml for bootstrap."

  # ■ 起動時依存
  # - EC2 bootstrapで必須
  type        = string
}

variable "compose_config_key" {
  description = "S3 object key for docker-compose.prod.yml."

  # ■ デフォルト配置
  type        = string
  default     = "docker-compose.prod.yml"
}

# ============================================================
# CDN Configuration
# ============================================================

variable "origin_shield_region" {
  description = "CloudFront Origin Shield region."

  # ■ CloudFrontのキャッシュ最適化
  type        = string
  default     = "ap-northeast-1"
}

variable "cloudfront_price_class" {
  description = "CloudFront price class."

  # ■ コスト最適化設定
  # PriceClass_100 = 日本 + 北米（安い）
  type        = string
  default     = "PriceClass_200"
}

# ============================================================
# Storage Naming
# ============================================================

variable "s3_bucket_name_prefix" {
  description = "Prefix for S3 bucket name. Random suffix is appended by module."

  # ■ グローバル一意制約対策
  # - S3 bucketは世界で一意
  type        = string
}

variable "route53_zone_id" {
  type = string
}
