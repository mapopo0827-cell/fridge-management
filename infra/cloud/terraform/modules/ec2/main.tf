# ============================================================
# EC2 Application Host (Docker Runtime Node)
# ============================================================
# ■ 役割
# - アプリケーション実行基盤（Dockerホスト）
# - CloudFrontのオリジンとして動作
#
# ■ 設計思想
# - Terraformは「インフラ作成のみ」
# - アプリのデプロイ・更新はDocker Compose側で管理
# - EC2はステートレス前提
# ============================================================

resource "aws_instance" "app" {

  # ============================================================
  # Basic Compute Configuration
  # ============================================================

  ami           = var.ami_id
  instance_type = var.instance_type

  # ■ ネットワーク配置
  # - Public subnet想定（CloudFront → 直接到達）
  subnet_id = var.subnet_id

  # ============================================================
  # Access Control
  # ============================================================

  # ■ SSHキー（任意）
  # - 本構成ではSSM推奨のため基本null運用
  key_name = var.key_name

  # ■ セキュリティグループ
  # - CloudFront origin-only + admin(SSM)構成
  vpc_security_group_ids = var.security_group_ids

  # ============================================================
  # IAM Role (Least Privilege)
  # ============================================================

  # ■ 役割
  # - S3からdocker-compose取得
  # - CloudWatch Logs出力
  # - SSM接続
  iam_instance_profile = var.iam_instance_profile

  # ============================================================
  # Bootstrap (User Data)
  # ============================================================

  # ■ 責務分離
  # - EC2は起動のみ責務
  # - アプリ起動は user_data + docker-compose
  #
  # ■ 注意
  # - 冪等性はuser_data側で担保必須
  user_data = var.user_data

  # ============================================================
  # Security Hardening (IMDSv2)
  # ============================================================

  metadata_options {

    # ■ IMDS有効化
    # - AWS SDK / SSM利用に必要
    http_endpoint = "enabled"

    # ■ IMDSv2強制
    # - SSRF対策（重要）
    http_tokens = "required"
  }

  # ============================================================
  # Storage
  # ============================================================

  root_block_device {

    # ■ データ保護
    # - EBS暗号化必須（デフォルトでも明示）
    encrypted = true

    # ■ GP3採用理由
    # - コスト効率 + IO安定性
    volume_type = "gp3"

    # ■ サイズ設計
    # - Docker + OS + logs想定
    volume_size = 30
  }

  # ============================================================
  # Tags (Ops Metadata)
  # ============================================================

  tags = {
    # ■ 識別名（AWSコンソール用）
    Name = "${var.project}-${var.environment}-app"

    # ■ 運用分析用メタデータ
    Project     = var.project
    Environment = var.environment

    # ■ ロール定義
    # - ALB構成に移行する際の判断材料
    Role        = "docker-host"
  }
}
