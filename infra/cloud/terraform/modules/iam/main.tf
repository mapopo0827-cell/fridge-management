# ============================================================
# IAM Module (EC2 Workload Permissions Only)
# ============================================================
# ■ 役割
# - EC2インスタンスに付与する最小権限IAMロールを管理
# - アプリ実行に必要なAWSアクセスのみ提供
#
# ■ 設計思想
# - Terraform実行権限とは完全分離
# - EC2 = ワークロード実行主体
# - IAM = 最小権限 + 明示的付与
#
# ■ 重要
# - このモジュールは「アプリ権限」だけを扱う
# - インフラ管理権限は絶対に含めない
# ============================================================

# ------------------------------------------------------------
# Caller Identity (for ARN construction)
# ------------------------------------------------------------
data "aws_caller_identity" "current" {}

# ============================================================
# EC2 Assume Role
# ============================================================

resource "aws_iam_role" "ec2_app" {

  # ■ ロール命名
  # - project/envで一意化（環境分離）
  name = "${var.project}-${var.environment}-ec2-app-role"

  # --------------------------------------------------------
  # Trust Policy (EC2 Assume Role)
  # --------------------------------------------------------
  # ■ 役割
  # - EC2インスタンスのみがこのロールを使用可能
  #
  # ■ セキュリティ境界
  # - 他AWSサービスからのAssumeを禁止
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "ec2.amazonaws.com"
        }
        Action = "sts:AssumeRole"
      }
    ]
  })

  tags = {
    Project     = var.project
    Environment = var.environment

    # ■ ロール用途識別
    Role        = "ec2-app"
  }
}

# ------------------------------------------------------------
# Instance Profile (EC2 Binding)
# ------------------------------------------------------------
resource "aws_iam_instance_profile" "ec2_app" {

  # ■ EC2にIAMロールを紐付けるためのラッパー
  name = "${var.project}-${var.environment}-ec2-app-profile"
  role = aws_iam_role.ec2_app.name
}

# ============================================================
# AWS Managed Policy: SSM Access
# ============================================================

resource "aws_iam_role_policy_attachment" "ssm_core" {

  # ■ 役割
  # - SSM Session Manager接続を有効化
  #
  # ■ セキュリティメリット
  # - SSH不要
  # - インバウンドポート不要
  role       = aws_iam_role.ec2_app.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}

# ============================================================
# S3: Compose Config Access (Read Only)
# ============================================================

resource "aws_iam_role_policy" "compose_config_read" {

  # ■ 役割
  # - docker-compose.prod.yml の取得専用権限
  #
  # ■ 設計思想
  # - インスタンス起動時のみ必要
  # - 書き込み禁止（改ざん防止）
  name = "${var.project}-${var.environment}-compose-config-read"
  role = aws_iam_role.ec2_app.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AllowReadComposeConfig"
        Effect = "Allow"
        Action = ["s3:GetObject"]

        # ■ 最小権限
        # - 特定ファイルのみ許可
        Resource = [
          "arn:aws:s3:::${var.compose_config_bucket_name}/${var.compose_config_key}"
        ]
      }
    ]
  })
}

# ============================================================
# Application Storage Access (Optional)
# ============================================================

resource "aws_iam_role_policy" "app_storage_minimum" {

  # ■ 条件付き作成
  # - enable_app_storage_access=true の場合のみ有効
  count = var.enable_app_storage_access ? 1 : 0

  # ■ 役割
  # - アプリのアップロード/ダウンロード用途
  # - signed URL運用想定
  name = "${var.project}-${var.environment}-app-storage-minimum"
  role = aws_iam_role.ec2_app.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [

      # ----------------------------------------
      # Bucket List (必要最小限)
      # ----------------------------------------
      {
        Sid    = "AllowListStorageBucket"
        Effect = "Allow"
        Action = ["s3:ListBucket"]

        # ■ 注意
        # - バケット単位の権限
        Resource = [var.storage_bucket_arn]
      },

      # ----------------------------------------
      # Object Read/Write
      # ----------------------------------------
      {
        Sid    = "AllowStorageObjectReadWrite"
        Effect = "Allow"
        Action = [
          "s3:GetObject",
          "s3:PutObject"
        ]

        # ■ 注意
        # - オブジェクトレベルは /* 必須
        Resource = ["${var.storage_bucket_arn}/*"]
      }
    ]
  })
}

# ============================================================
# CloudWatch Logs Access
# ============================================================

resource "aws_iam_role_policy" "cloudwatch_logs_minimum" {

  # ■ 条件付き作成
  # - ログ出力が必要な環境のみ有効化
  count = var.enable_cloudwatch_logs ? 1 : 0

  name = "${var.project}-${var.environment}-cloudwatch-logs-minimum"
  role = aws_iam_role.ec2_app.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [

      # ----------------------------------------
      # Log Group Creation
      # ----------------------------------------
      {
        Sid    = "AllowCreateLogGroup"
        Effect = "Allow"
        Action = ["logs:CreateLogGroup"]

        # ■ スコープ
        # - account + regionレベル
        Resource = [
          "arn:aws:logs:${var.aws_region}:${data.aws_caller_identity.current.account_id}:*"
        ]
      },

      # ----------------------------------------
      # Log Stream Write
      # ----------------------------------------
      {
        Sid    = "AllowWriteAppLogStream"
        Effect = "Allow"
        Action = [
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]

        # ■ 重要
        # - アプリ専用ロググループに限定
        Resource = [
          "arn:aws:logs:${var.aws_region}:${data.aws_caller_identity.current.account_id}:log-group:/aws/ec2/${var.project}-${var.environment}-app*:*"
        ]
      }
    ]
  })
}
