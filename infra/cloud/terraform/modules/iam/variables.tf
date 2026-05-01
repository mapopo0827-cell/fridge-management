# ============================================================
# IAM Module Variables (Security Boundary Inputs)
# ============================================================
# ■ 役割
# - EC2 IAMポリシー生成のための入力パラメータ
# - 権限設計の“外部制御ポイント”
#
# ■ 設計思想
# - IAMはコード内でハードコードしない
# - 必要なリソースだけ外部から注入する
# - 最小権限原則を維持するための構造
# ============================================================

variable "project" {

  # ------------------------------------------------------------
  # Project Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - IAMリソース命名
  # - タグ付け（コスト管理・監査）
  #
  # ■ 注意
  # - 変更するとIAMリソース再作成リスクあり
  description = "Project identifier for naming and tags."
  type        = string
}

variable "environment" {

  # ------------------------------------------------------------
  # Environment Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - dev / stg / prod の分離
  # - IAMスコープ分離の基準
  #
  # ■ 注意
  # - 権限境界のキーなので変更は危険
  description = "Environment identifier for naming and tags."
  type        = string
}

variable "aws_region" {

  # ------------------------------------------------------------
  # AWS Region
  # ------------------------------------------------------------
  # ■ 用途
  # - CloudWatch Logs ARN生成に使用
  #
  # ■ 設計ポイント
  # - IAM policyはregion依存なので明示必須
  description = "AWS region for CloudWatch Logs ARN construction."
  type        = string
}

variable "compose_config_bucket_name" {

  # ------------------------------------------------------------
  # Bootstrap Config Bucket
  # ------------------------------------------------------------
  # ■ 用途
  # - EC2起動時にdocker-compose取得
  #
  # ■ セキュリティ観点
  # - 読み取り権限は限定されるべき
  description = "S3 bucket name that stores docker-compose.prod.yml."
  type        = string
}

variable "compose_config_key" {

  # ------------------------------------------------------------
  # Bootstrap Config Key
  # ------------------------------------------------------------
  # ■ 用途
  # - S3 objectの精密指定
  #
  # ■ 設計
  # - バケット全体ではなく単一ファイル権限に制限
  description = "S3 object key for docker-compose.prod.yml."
  type        = string
}

variable "storage_bucket_arn" {

  # ------------------------------------------------------------
  # Application Storage Bucket
  # ------------------------------------------------------------
  # ■ 用途
  # - アプリのアップロード/ダウンロード領域
  #
  # ■ セキュリティ重要度：高
  # - ここが実質データレイヤー権限
  description = "S3 storage bucket ARN for signed upload/download flow."
  type        = string
}

variable "enable_cloudwatch_logs" {

  # ------------------------------------------------------------
  # Logging Permission Toggle
  # ------------------------------------------------------------
  # ■ 役割
  # - CloudWatch Logs権限の有効化スイッチ
  #
  # ■ 設計意図
  # - devではOFF可能にするための安全弁
  #
  # ■ 注意
  # - prodでは基本 true 固定が望ましい
  description = "Enable minimum CloudWatch Logs write policy for EC2 workload."
  type        = bool
  default     = true
}

variable "enable_app_storage_access" {

  # ------------------------------------------------------------
  # Storage Access Toggle
  # ------------------------------------------------------------
  # ■ 役割
  # - S3 read/write権限の有効化
  #
  # ■ 設計意図
  # - 環境による権限制御（devで無効化可能）
  #
  # ■ 重要
  # - falseにするとアプリ機能が壊れる可能性あり
  description = "Allow EC2 workload to read/write storage bucket objects for signed URL workflows."
  type        = bool
  default     = true
}
