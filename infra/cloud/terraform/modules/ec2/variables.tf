# ============================================================
# EC2 Module Input Variables
# ============================================================
# ■ 役割
# - EC2インスタンス生成に必要な外部入力定義
# - このモジュールの公開APIとして機能する
#
# ■ 設計思想
# - EC2は「汎用ホスト」
# - アプリケーション知識は持たない（疎結合設計）
# ============================================================

variable "project" {

  # ------------------------------------------------------------
  # Project Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - リソース命名規則
  # - タグ統一
  #
  # ■ 注意
  # - 変更するとリソース再作成や差分増加の原因
  description = "Project identifier used for resource naming."
  type        = string
}

variable "environment" {

  # ------------------------------------------------------------
  # Environment Separation Key
  # ------------------------------------------------------------
  # ■ 用途
  # - dev / stg / prod の完全分離
  # - IAM / Network / Storageの分岐キー
  #
  # ■ 重要
  # - 誤設定 = 環境混線リスク
  description = "Environment identifier (dev/stg/prod)."
  type        = string
}

variable "subnet_id" {

  # ------------------------------------------------------------
  # Network Placement
  # ------------------------------------------------------------
  # ■ 用途
  # - EC2配置先Subnet指定
  #
  # ■ 注意
  # - Public/Private設計に直結
  # - CloudFront構成ではPublic subnet前提になりやすい
  description = "Subnet ID where EC2 instance is placed."
  type        = string
}

variable "ami_id" {

  # ------------------------------------------------------------
  # Machine Image
  # ------------------------------------------------------------
  # ■ 用途
  # - OS + 初期環境定義
  #
  # ■ 注意
  # - バージョン固定必須（latestは禁止）
  # - セキュリティパッチ影響あり
  description = "AMI ID for EC2 instance."
  type        = string
}

variable "instance_type" {

  # ------------------------------------------------------------
  # Compute Size
  # ------------------------------------------------------------
  # ■ 用途
  # - CPU / Memory / Network性能決定
  #
  # ■ 注意
  # - コストに直結
  # - 負荷増大時のスケール戦略が必要
  description = "EC2 instance type."
  type        = string
}

variable "key_name" {

  # ------------------------------------------------------------
  # SSH Key (Optional)
  # ------------------------------------------------------------
  # ■ 設計思想
  # - 基本はSSM運用前提
  # - SSHは緊急用途のみ
  #
  # ■ セキュリティ
  # - SSH運用は攻撃面を増やすため推奨しない
  description = "Optional EC2 key pair name. Prefer SSM over SSH in this architecture."
  type        = string
  default     = null
}

variable "iam_instance_profile" {

  # ------------------------------------------------------------
  # IAM Role Binding
  # ------------------------------------------------------------
  # ■ 役割
  # - S3 / SSM / CloudWatchアクセス制御
  #
  # ■ 重要
  # - 権限過剰は即セキュリティリスク
  description = "EC2 instance profile name created by IAM module."
  type        = string
}

variable "security_group_ids" {

  # ------------------------------------------------------------
  # Security Layer
  # ------------------------------------------------------------
  # ■ 役割
  # - ネットワークアクセス制御
  #
  # ■ 構成
  # - app SG (CloudFront)
  # - admin SG (SSM)
  #
  # ■ 注意
  # - ここが最重要セキュリティ境界
  description = "List of security group IDs to attach to EC2 instance (app + admin)."
  type        = list(string)
}

variable "user_data" {

  # ------------------------------------------------------------
  # Bootstrap Script
  # ------------------------------------------------------------
  # ■ 役割
  # - 初回起動時の環境構築
  # - docker/nginx/app起動
  #
  # ■ 設計思想
  # - EC2はステートレス
  # - アプリはuser_data + dockerで構成
  #
  # ■ 注意
  # - 冪等性がないと再起動事故になる
  description = "Bootstrap user data script rendered by root module."
  type        = string
}
