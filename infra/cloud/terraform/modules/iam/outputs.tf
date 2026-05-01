# ============================================================
# IAM Module Outputs (Access Boundary Interface)
# ============================================================
# ■ 役割
# - EC2に付与したIAMリソース情報を外部モジュールへ公開
# - EC2 / CI / 運用ツールから参照される
#
# ■ 設計思想
# - IAMはセキュリティ境界
# - outputは「権限の受け渡し口」なので最小限公開
# ============================================================

output "ec2_role_name" {

  # ------------------------------------------------------------
  # IAM Role Name
  # ------------------------------------------------------------
  # ■ 用途
  # - AWSコンソール/CLIでの確認
  # - デバッグ・運用用途
  #
  # ■ 注意
  # - 直接アタッチ変更など運用操作に影響
  description = "EC2 workload IAM role name."

  value = aws_iam_role.ec2_app.name
}

output "ec2_role_arn" {

  # ------------------------------------------------------------
  # IAM Role ARN (Global Identifier)
  # ------------------------------------------------------------
  # ■ 用途
  # - 他AWSサービスとの統合
  # - CloudTrail / audit / policy参照
  #
  # ■ 重要
  # - IAMのグローバル一意識別子
  # - cross-account連携時に必須
  description = "EC2 workload IAM role ARN."

  value = aws_iam_role.ec2_app.arn
}

output "instance_profile_name" {

  # ------------------------------------------------------------
  # Instance Profile Name (EC2 Binding Object)
  # ------------------------------------------------------------
  # ■ 役割
  # - EC2にIAMロールをアタッチするための中間オブジェクト
  #
  # ■ 設計上重要
  # - EC2 moduleはこれを使って権限付与する
  # - roleそのものではなくprofileを参照する点に注意
  description = "Created EC2 workload instance profile name."

  value = aws_iam_instance_profile.ec2_app.name
}

output "instance_profile_arn" {

  # ------------------------------------------------------------
  # Instance Profile ARN
  # ------------------------------------------------------------
  # ■ 用途
  # - AWS内部参照（監査・自動化）
  # - CI/CDやインベントリ管理で使用可能
  #
  # ■ 注意
  # - role ARNとは別物（混同しやすい）
  description = "Created EC2 workload instance profile ARN."

  value = aws_iam_instance_profile.ec2_app.arn
}
