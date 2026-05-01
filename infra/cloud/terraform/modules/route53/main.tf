# ============================================================
# Route53 Records (CloudFront Alias Routing)
# ============================================================
# ■ 役割
# - アプリケーションドメインをCloudFrontへルーティング
# - IPv4 / IPv6 両対応のエッジ配信構成
#
# ■ 設計思想
# - DNSはCloudFrontを唯一の公開エンドポイントにする
# - EC2は直接公開せず完全に隠蔽する
# ============================================================

resource "aws_route53_record" "app_a" {

  # ------------------------------------------------------------
  # A Record (IPv4 Alias → CloudFront)
  # ------------------------------------------------------------
  # ■ 役割
  # - IPv4クライアント向けエントリポイント
  #
  # ■ 設計意図
  # - CloudFrontのエッジに統一することで
  #   オリジン（EC2）を完全に隠蔽する
  #
  # ■ 重要
  # - AliasレコードのためIP固定不要（運用コスト削減）
  zone_id = var.zone_id
  name    = var.app_domain_name
  type    = "A"

  alias {
    name                   = var.cloudfront_domain_name
    zone_id                = var.cloudfront_hosted_zone_id
    evaluate_target_health = false
  }
}

resource "aws_route53_record" "app_aaaa" {

  # ------------------------------------------------------------
  # AAAA Record (IPv6 Alias → CloudFront)
  # ------------------------------------------------------------
  # ■ 役割
  # - IPv6クライアント向けエントリポイント
  #
  # ■ 設計意図
  # - CloudFrontのIPv6対応を活用
  # - グローバルアクセシビリティ向上
  #
  # ■ 注意
  # - CloudFront側のIPv6無効化時は無効になる
  zone_id = var.zone_id
  name    = var.app_domain_name
  type    = "AAAA"

  alias {
    name                   = var.cloudfront_domain_name
    zone_id                = var.cloudfront_hosted_zone_id
    evaluate_target_health = false
  }
}
