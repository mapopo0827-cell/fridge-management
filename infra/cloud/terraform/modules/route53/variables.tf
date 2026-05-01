# ============================================================
# Route53 Module Variables
# ============================================================
# ■ 役割
# - CloudFront をフロントにしたアプリケーションのDNSレコード管理
# - A / AAAA alias レコードを生成するための入力定義
#
# ■ 設計思想
# - DNSはCloudFrontを唯一の公開入口とする
# - Route53は「名前解決レイヤー」に徹する（ロジックを持たない）
# ============================================================

variable "zone_id" {

  # ------------------------------------------------------------
  # Route53 Hosted Zone ID
  # ------------------------------------------------------------
  # ■ 用途
  # - DNSレコード作成先のホストゾーン指定
  #
  # ■ 注意
  # - 本番では基本的に data source で取得するのが安全
  # - 誤って別ゾーンに作成すると即障害になる
  description = "Route53 hosted zone ID."
  type        = string
}

variable "app_domain_name" {

  # ------------------------------------------------------------
  # Application Domain Name (FQDN)
  # ------------------------------------------------------------
  # ■ 用途
  # - CloudFrontに紐づく公開ドメイン名
  # - A / AAAA alias レコードの名前部分
  #
  # ■ 例
  # - app.example.com
  #
  # ■ 設計意図
  # - アプリの唯一の外部公開エントリーポイント
  description = "Application record name."
  type        = string
}

variable "cloudfront_domain_name" {

  # ------------------------------------------------------------
  # CloudFront Distribution Domain
  # ------------------------------------------------------------
  # ■ 用途
  # - Route53 alias の転送先
  #
  # ■ 重要
  # - CloudFrontが実体のエッジレイヤー
  # - 直接EC2には絶対に向けない
  #
  # ■ 例
  # - d123abcd.cloudfront.net
  description = "CloudFront domain name target."
  type        = string
}

variable "cloudfront_hosted_zone_id" {

  # ------------------------------------------------------------
  # CloudFront Hosted Zone ID (AWS Managed)
  # ------------------------------------------------------------
  # ■ 用途
  # - Route53 alias レコード用の固定ゾーンID
  #
  # ■ 補足
  # - CloudFrontはリージョンではなくグローバルサービスのため固定値
  # - AWSが提供する特殊なHosted Zone ID
  description = "CloudFront hosted zone ID target."
  type        = string
}
