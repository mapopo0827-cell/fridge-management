# ============================================================
# EC2 Module Outputs (External Interface)
# ============================================================
# ■ 役割
# - 他Terraformモジュールや外部ツールにEC2情報を公開
# - CloudFront / 運用 / CI/CDの入力データになる
#
# ■ 設計思想
# - EC2は内部リソース
# - 外部はoutput経由でのみ参照（疎結合設計）
# ============================================================

output "public_ip" {

  # ------------------------------------------------------------
  # Public IP Address
  # ------------------------------------------------------------
  # ■ 用途
  # - デバッグ用途（SSM不可時の緊急アクセス）
  # - 一時的な疎通確認
  #
  # ■ 注意
  # - 本番では直接利用しない前提（CloudFront経由が正）
  # - 再作成で変化する可能性あり（非固定値）
  description = "Public IP address of EC2 instance."

  value = aws_instance.app.public_ip
}

output "public_dns" {

  # ------------------------------------------------------------
  # Public DNS (Origin Endpoint)
  # ------------------------------------------------------------
  # ■ 用途
  # - CloudFront originとして利用
  # - HTTPリバースプロキシの接続先
  #
  # ■ 重要
  # - CloudFront構成の中核依存値
  # - インスタンス再作成で変更される可能性あり
  description = "Public DNS name of EC2 instance for CloudFront origin."

  value = aws_instance.app.public_dns
}

output "instance_id" {

  # ------------------------------------------------------------
  # EC2 Instance Identifier
  # ------------------------------------------------------------
  # ■ 用途
  # - SSM接続ターゲット
  # - AWS CLI/CloudWatch/運用自動化
  #
  # ■ 安定性
  # - インスタンス再作成ごとに変化
  # - 永続識別子ではない
  description = "EC2 instance ID."

  value = aws_instance.app.id
}
