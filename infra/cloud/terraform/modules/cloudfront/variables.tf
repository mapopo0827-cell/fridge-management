# ============================================================
# CloudFront Module Input Variables
# ============================================================
# ■ 役割
# - CloudFrontリソース構築に必要な外部入力定義
# - このモジュールの「公開API」に相当する
#
# ■ 設計思想
# - CloudFrontはエッジレイヤーの中核
# - 入力ミス＝DNS/公開障害につながるため慎重に扱う
# ============================================================

variable "project" {
  description = "Project identifier for naming and tags."

  # ■ 影響範囲
  # - 全リソース名・タグに反映される
  # - 変更すると既存リソース差分が大量発生する可能性あり
  type = string
}

variable "environment" {
  description = "Environment identifier for naming and tags."

  # ■ 重要度: 高
  # - prod/devで完全分離される前提
  # - IAM / DNS / S3命名に影響
  type = string
}

variable "app_domain_name" {
  description = "Application FQDN attached to CloudFront alias."

  # ■ 重要度: 非常に高い
  # - Route53 aliasのターゲット
  # - 実ユーザーがアクセスする公開ドメイン
  # - 誤設定 = 即アクセス不能
  type = string
}

variable "origin_domain_name" {
  description = "Origin domain name (EC2 public DNS)."

  # ■ 依存関係
  # - CloudFrontのバックエンド（EC2）
  # - EC2再作成時に変更される可能性あり
  type = string
}

variable "acm_certificate_arn" {
  description = "ACM certificate ARN from us-east-1 for CloudFront viewer TLS."

  # ■ 重要制約
  # - CloudFrontは必ず us-east-1 のACM証明書が必要
  # - 他リージョン不可（AWS仕様）
  type = string
}

variable "origin_verify_header_value" {
  description = "Secret header value CloudFront sends to origin."

  # ■ セキュリティ要素
  # - origin直アクセス防止の簡易認証トークン
  # - 外部公開禁止（漏洩するとバイパス可能）
  type = string
}

variable "origin_shield_region" {
  description = "Origin Shield region for CloudFront."

  # ■ 性能・コスト設定
  # - CloudFrontの中間キャッシュリージョン
  # - レイテンシ削減とオリジン負荷軽減
  type = string
}

variable "price_class" {
  description = "CloudFront price class."

  # ■ コスト制御
  # PriceClass_100: 最安（日本・北米中心）
  # PriceClass_200: 中間
  # PriceClass_All: グローバル（高コスト）
  type = string
  default = "PriceClass_200"
}
