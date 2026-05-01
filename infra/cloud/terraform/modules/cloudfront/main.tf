# ============================================================
# CloudFront Distribution (Edge Layer)
# ============================================================
# ■ 役割
# - グローバルCDN + TLS終端
# - EC2（オリジン）へのトラフィック中継
#
# ■ アーキテクチャ
# User → CloudFront → EC2 (nginx)
#
# ■ 注意
# - 本構成は「EC2単一オリジン構成」
# - 将来的にALB化やマルチオリジン化を想定可能
# ============================================================

locals {
  # ------------------------------------------------------------
  # Origin Identifier
  # ------------------------------------------------------------
  # ■ CloudFront内部識別用ID
  # - 複数オリジン構成に拡張する場合のキー
  origin_id = "ec2-origin"
}

resource "aws_cloudfront_distribution" "cdn" {

  # ============================================================
  # General Settings
  # ============================================================

  enabled         = true

  # ■ IPv6有効化
  # - モダン環境対応（モバイル含む）
  is_ipv6_enabled = true

  comment = "${var.project}-${var.environment} edge gateway"

  # ■ 公開ドメイン設定
  # - Route53 aliasと一致する必要あり
  aliases = [var.app_domain_name]

  # ■ コスト最適化設定
  price_class = var.price_class

  # ■ SPA/SSR前提でルートファイルは空
  default_root_object = ""

  # ============================================================
  # Origin Configuration (EC2)
  # ============================================================
  origin {
    domain_name = var.origin_domain_name
    origin_id   = local.origin_id

    # --------------------------------------------------------
    # Origin Authentication (Security Layer)
    # --------------------------------------------------------
    # ■ 目的
    # - CloudFront以外からの直接アクセス防止
    # - オリジン保護（簡易WAF的役割）
    custom_header {
      name  = "X-Origin-Verify"
      value = var.origin_verify_header_value
    }

    # --------------------------------------------------------
    # Origin Protocol Policy
    # --------------------------------------------------------
    # ■ 現状: http-only
    # - CloudFront → EC2間はVPC外HTTP通信
    # - ALBなし構成のため簡易構成
    #
    # ■ 改善余地
    # - ALB導入 or HTTPS化でセキュア化可能
    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "http-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }

    # --------------------------------------------------------
    # Origin Shield
    # --------------------------------------------------------
    # ■ 役割
    # - オリジンへのアクセス集中を防止
    # - キャッシュヒット率向上
    origin_shield {
      enabled              = true
      origin_shield_region = var.origin_shield_region
    }
  }

  # ============================================================
  # Cache Behavior (Default)
  # ============================================================

  default_cache_behavior {

    target_origin_id = local.origin_id

    # --------------------------------------------------------
    # HTTPS Enforcement
    # --------------------------------------------------------
    viewer_protocol_policy = "redirect-to-https"

    # --------------------------------------------------------
    # HTTP Methods
    # --------------------------------------------------------
    # ■ フルAPI対応構成
    # - REST API / GraphQL / SSRすべて対応可能
    allowed_methods = ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]

    # ■ キャッシュ対象
    # - GET/HEADのみキャッシュ（安全設計）
    cached_methods = ["GET", "HEAD"]

    # --------------------------------------------------------
    # Compression
    # --------------------------------------------------------
    # ■ 転送量削減（コスト最適化）
    compress = true

    # --------------------------------------------------------
    # Cache Policy (legacy style)
    # --------------------------------------------------------
    # ■ 注意
    # - forwarded_valuesは旧方式（将来的にcache_policy推奨）
    forwarded_values {
      query_string = true

      # ■ ヘッダ転送
      # - Host: マルチドメイン対応
      # - Proto: HTTPS判定
      # - Country: Geo-based処理用
      headers = [
        "Host",
        "CloudFront-Forwarded-Proto",
        "CloudFront-Viewer-Country"
      ]

      cookies {
        forward = "all"
      }
    }

    # --------------------------------------------------------
    # TTL Settings (NO CACHE)
    # --------------------------------------------------------
    # ■ 現状: キャッシュ無効設計
    # - APIサーバー前提構成
    # - SSR/動的コンテンツ想定
    #
    # ■ 注意
    # - 静的コンテンツがある場合はTTL設計を分離すべき
    min_ttl     = 0
    default_ttl = 0
    max_ttl     = 0
  }

  # ============================================================
  # Security Restrictions
  # ============================================================

  restrictions {
    geo_restriction {
      # ■ 制限なし（グローバル公開）
      restriction_type = "none"
    }
  }

  # ============================================================
  # TLS / Certificate
  # ============================================================

  viewer_certificate {

    # ■ ACM証明書（us-east-1必須）
    acm_certificate_arn = var.acm_certificate_arn

    # ■ SNI方式（複数ドメイン対応）
    ssl_support_method = "sni-only"

    # ■ セキュリティ強化TLS
    minimum_protocol_version = "TLSv1.2_2021"
  }

  # ============================================================
  # Tags
  # ============================================================

  tags = {
    Name        = "${var.project}-${var.environment}-cdn"
    Project     = var.project
    Environment = var.environment

    # ■ レイヤー識別（運用・障害調査用）
    Layer       = "edge"
  }
}
