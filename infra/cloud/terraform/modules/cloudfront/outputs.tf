# ============================================================
# CloudFront Outputs (Module Interface)
# ============================================================
# ■ 役割
# - 他モジュール（Route53など）へCloudFront情報を公開する
# - このモジュールの外部公開APIに相当する
#
# ■ 設計思想
# - CloudFrontは内部リソース
# - 外部（Route53など）からはoutput経由でのみ参照させる
# ============================================================

output "distribution_id" {

  # ------------------------------------------------------------
  # CloudFront Distribution Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - デプロイ後のCloudFront操作（invalidations等）
  # - CI/CDパイプラインで参照可能
  #
  # ■ 注意
  # - 変更されることは基本ないが削除時は変化する
  description = "CloudFront distribution ID."

  value = aws_cloudfront_distribution.cdn.id
}

output "domain_name" {

  # ------------------------------------------------------------
  # CloudFront Domain Name
  # ------------------------------------------------------------
  # ■ 用途
  # - Route53 alias record の target
  # - ユーザーアクセスの最終エンドポイント
  #
  # ■ 重要
  # - https://xxxxx.cloudfront.net 形式のFQDN
  # - DNS設計の中核になる値
  description = "CloudFront domain name."

  value = aws_cloudfront_distribution.cdn.domain_name
}

output "hosted_zone_id" {

  # ------------------------------------------------------------
  # CloudFront Hosted Zone ID
  # ------------------------------------------------------------
  # ■ 用途
  # - Route53 alias record作成時に必須
  # - AWS公式固定値（リージョン非依存）
  #
  # ■ 注意
  # - CloudFrontはグローバルサービスのため
  #   hosted zone id は固定だがTerraformで取得するのが安全
  description = "CloudFront hosted zone ID used by Route53 alias."

  value = aws_cloudfront_distribution.cdn.hosted_zone_id
}
