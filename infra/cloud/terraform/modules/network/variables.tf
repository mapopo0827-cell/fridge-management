# ============================================================
# Network Module Variables (Security & Infrastructure Inputs)
# ============================================================
# ■ 役割
# - VPC内ネットワーク構成（Security Group等）の制御入力
# - 環境ごとのネットワーク境界を定義する
#
# ■ 設計思想
# - ネットワークは環境依存が強いため完全パラメータ化
# - feature flagで構成を切り替え可能にする
# ============================================================

variable "project" {

  # ------------------------------------------------------------
  # Project Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - SG名、タグ、リソース識別子生成
  #
  # ■ 注意
  # - 変更すると既存SGの再作成が発生する可能性あり
  description = "Project identifier for tags and naming."
  type        = string
}

variable "environment" {

  # ------------------------------------------------------------
  # Environment Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - dev / stg / prod の論理分離
  # - セキュリティ境界の識別子
  #
  # ■ 重要
  # - ネットワークレイヤーでは特に影響範囲が大きい
  description = "Environment identifier for tags and naming."
  type        = string
}

variable "vpc_id" {

  # ------------------------------------------------------------
  # Target VPC
  # ------------------------------------------------------------
  # ■ 役割
  # - SGを作成する対象VPCを指定
  #
  # ■ 設計ポイント
  # - ネットワークはVPCに強く依存するため必須入力
  # - マルチVPC対応の基盤になる
  #
  # ■ 注意
  # - 別VPCへ変更するとSGは再作成される
  description = "Target VPC ID for security groups."
  type        = string
}

variable "enable_admin_sg" {

  # ------------------------------------------------------------
  # Admin Security Group Feature Flag
  # ------------------------------------------------------------
  # ■ 役割
  # - SSM管理用セキュリティグループの有効/無効制御
  #
  # ■ 設計思想
  # - dev環境では無効化可能にして最小構成にする
  # - prodでは通常 true 固定
  #
  # ■ セキュリティ観点
  # - SSH不要設計の前提スイッチ
  # - 無効化するとSSM運用が成立しない可能性あり
  #
  # ■ 注意
  # - 他module依存がある場合はfalseにできない設計になりやすい
  description = "Create admin security group for SSM Session Manager access."
  type        = bool
  default     = true
}
