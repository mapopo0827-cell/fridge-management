# ============================================================
# Network Module Outputs (Security Boundary Interface)
# ============================================================
# ■ 役割
# - VPC内セキュリティ境界（SG・Prefix List）を外部へ公開
# - EC2 / ALB / CloudFront構成モジュールが参照する基盤情報
#
# ■ 設計思想
# - セキュリティ設定をモジュール内に閉じ込めつつ
#   必要最小限だけ外部公開する
# ============================================================

output "app_security_group_id" {

  # ------------------------------------------------------------
  # App Security Group ID
  # ------------------------------------------------------------
  # ■ 用途
  # - EC2 / ALB にアタッチされるメインSG
  # - CloudFrontオリジン制御の入口
  #
  # ■ 設計意図
  # - “インターネット非公開アプリ”の唯一の入口制御
  #
  # ■ 重要
  # - このSGが実質アプリの公開境界になる
  description = "Application-tier security group ID (CloudFront origin)."

  value = aws_security_group.app.id
}

output "admin_security_group_id" {

  # ------------------------------------------------------------
  # Admin Security Group ID
  # ------------------------------------------------------------
  # ■ 用途
  # - SSM Session Manager 経由の管理アクセス制御
  # - 運用・デバッグ用途
  #
  # ■ 設計思想
  # - SSH廃止前提のゼロトラスト管理層
  # - インバウンドなし設計の補助SG
  #
  # ■ 注意
  # - 単体では意味がなく、SSM + VPC endpoint とセット
  description = "Admin security group ID (SSM Session Manager)."

  value = aws_security_group.admin.id
}

output "cloudfront_prefix_list_id" {

  # ------------------------------------------------------------
  # CloudFront Managed Prefix List ID
  # ------------------------------------------------------------
  # ■ 用途
  # - CloudFront origin-facing IPレンジ制御
  # - SG ingress制御の基盤データ
  #
  # ■ 設計意図
  # - CloudFront IPの変動をAWS管理で吸収
  # - 手動IP更新を排除
  #
  # ■ 重要ポイント
  # - “CloudFrontのみ許可”のセキュリティ基盤
  # - これがないと直アクセス遮断が成立しない
  description = "Managed prefix list ID used to allow only CloudFront ingress."

  value = data.aws_ec2_managed_prefix_list.cloudfront_origin_facing.id
}
