# ============================================================
# Network Security Group Design (App / Admin Separation)
# ============================================================
# ■ 設計思想
# - アプリ層と管理層を完全分離
# - インバウンドは最小化（ゼロトラスト寄り）
# - CloudFrontのみを唯一の公開入口とする
# ============================================================

data "aws_ec2_managed_prefix_list" "cloudfront_origin_facing" {

  # ------------------------------------------------------------
  # CloudFront Origin-Facing IP Range
  # ------------------------------------------------------------
  # ■ 役割
  # - CloudFrontからのアクセス元IPをAWS管理プレフィックスで制御
  #
  # ■ 設計意図
  # - IP直指定を避ける（CloudFrontのIP変動に追従）
  # - セキュリティと運用性の両立
  #
  # ■ 重要
  # - これを使うことで「CloudFront以外からの直接アクセス遮断」
  name = "com.amazonaws.global.cloudfront.origin-facing"
}

# ============================================================
# App Security Group
# ============================================================
resource "aws_security_group" "app" {

  # ------------------------------------------------------------
  # App SG: CloudFront only ingress
  # ------------------------------------------------------------
  # ■ 役割
  # - Webアプリ公開用セキュリティグループ
  #
  # ■ 設計思想
  # - 直接インターネット公開しない
  # - CloudFront経由のみ許可
  # - L7はCloudFront / Nginxで制御
  name        = "${var.project}-${var.environment}-app-sg"
  description = "Ingress from CloudFront origin-facing network"
  vpc_id      = var.vpc_id

  ingress {

    # --------------------------------------------------------
    # HTTP ingress ONLY from CloudFront
    # --------------------------------------------------------
    # ■ セキュリティモデル
    # Internet → CloudFront → EC2（直接不可）
    #
    # ■ メリット
    # - DDoS軽減
    # - WAF適用可能
    # - オリジン隠蔽
    #
    # ■ 注意
    # - HTTPSはCloudFront側で終端
    from_port       = 80
    to_port         = 80
    protocol        = "tcp"
    prefix_list_ids = [data.aws_ec2_managed_prefix_list.cloudfront_origin_facing.id]
  }

  egress {

    # --------------------------------------------------------
    # Outbound: Fully open
    # --------------------------------------------------------
    # ■ 理由
    # - S3 / ECR / AWS APIアクセスが必要
    # - NATなし構成でも拡張可能にするため
    #
    # ■ アンチパターン
    # - egress制限しすぎると運用不能になる
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "${var.project}-${var.environment}-app-sg"
    Project     = var.project
    Environment = var.environment
    Role        = "app-tier"
  }
}

# ============================================================
# Admin Security Group
# ============================================================
resource "aws_security_group" "admin" {

  # ------------------------------------------------------------
  # Admin SG: SSM-only access
  # ------------------------------------------------------------
  # ■ 役割
  # - EC2管理用（デバッグ・運用）
  #
  # ■ 設計思想
  # - SSH禁止
  # - SSM Session Managerのみ許可
  # - インバウンドゼロ（ゼロトラスト）
  name        = "${var.project}-${var.environment}-admin-sg"
  description = "Admin and SSM access for debugging"
  vpc_id      = var.vpc_id

  # ■ 重要設計
  # - SSMはインバウンド不要
  # - エージェントがアウトバウンド通信するだけ

  egress {

    # --------------------------------------------------------
    # Outbound for SSM + AWS APIs
    # --------------------------------------------------------
    # ■ 必須理由
    # - SSM接続
    # - CloudWatch / S3 / ECR通信
    #
    # ■ 注意
    # - ここを閉じるとSSMが死ぬ
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "${var.project}-${var.environment}-admin-sg"
    Project     = var.project
    Environment = var.environment
    Role        = "admin"
  }
}
