# ============================================================
# S3 Module Input Variables
# ============================================================
# ■ 役割
# - S3バケット生成に必要な最小限の入力定義
# - モジュールを環境非依存で再利用可能にする
#
# ■ 設計思想
# - bucket名はprefix + randomで一意性を担保
# - project / environmentはタグ統一のため必須化
# - 余計な設定を持たせず「責務をS3に閉じる」
# ============================================================

variable "bucket_name_prefix" {

  # ------------------------------------------------------------
  # S3 Bucket Name Prefix
  # ------------------------------------------------------------
  # ■ 用途
  # - グローバル一意なS3バケット名のベース文字列
  # - random suffix と組み合わせて衝突回避
  #
  # ■ 例
  # - fridge-management-upload-prod-xxxxxx
  #
  # ■ 設計意図
  # - 環境ごとに明確な命名規則を維持するため
  description = "Prefix for bucket name. Random suffix is appended."
  type        = string
}

variable "project" {

  # ------------------------------------------------------------
  # Project Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - AWSリソースタグ統一
  # - 複数サービス横断でのリソース識別
  #
  # ■ 例
  # - fridge-management
  #
  # ■ 設計意図
  # - マルチプロジェクト環境での混同防止
  description = "Project identifier used for tags."
  type        = string
}

variable "environment" {

  # ------------------------------------------------------------
  # Environment Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - dev / stg / prod の環境識別
  # - リソースタグ・名前空間の分離
  #
  # ■ 重要
  # - 誤設定すると本番と開発が混在するリスクあり
  #
  # ■ 例
  # - prod
  description = "Environment identifier used for tags."
  type        = string
}
