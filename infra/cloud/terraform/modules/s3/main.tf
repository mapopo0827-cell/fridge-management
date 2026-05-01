# ============================================================
# S3 Bucket (Application Storage Module)
# ============================================================
# ■ 役割
# - アプリケーションのアップロードストレージ
# - 署名付きURL・API経由のファイル保存先
#
# ■ 設計思想
# - 完全プライベートバケット（Publicアクセス禁止）
# - 暗号化・バージョニング・転送制御を強制
# - Terraformでセキュリティベースラインを固定化
#
# ■ 前提
# - CloudFront / EC2 / API からのみアクセス
# - 直接インターネット公開は禁止
# ============================================================

terraform {
  required_providers {
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

# ------------------------------------------------------------
# Random suffix for bucket uniqueness
# ------------------------------------------------------------
# ■ 目的
# - S3 bucket nameのグローバル一意性確保
# - マルチ環境（dev/stg/prod）衝突防止
resource "random_string" "suffix" {
  length  = 6
  special = false
  upper   = false
}

# ------------------------------------------------------------
# Main S3 Bucket
# ------------------------------------------------------------
# ■ 役割
# - アプリケーションファイル保存領域
#
# ■ 重要設計
# - force_destroy = false → 誤削除防止（本番安全設計）
# - バケット名はprefix + randomで衝突回避
resource "aws_s3_bucket" "app" {
  bucket        = "${var.bucket_name_prefix}-${random_string.suffix.result}"
  force_destroy = false

  tags = {
    Name        = "${var.project}-${var.environment}-uploads"
    Project     = var.project
    Environment = var.environment
    Role        = "uploads"
  }
}

# ------------------------------------------------------------
# Object Ownership Control
# ------------------------------------------------------------
# ■ BucketOwnerEnforcedの意味
# - ACL完全無効化（最も安全な設定）
# - 他アカウントACL事故を防止
resource "aws_s3_bucket_ownership_controls" "app" {
  bucket = aws_s3_bucket.app.id

  rule {
    object_ownership = "BucketOwnerEnforced"
  }
}

# ------------------------------------------------------------
# Versioning
# ------------------------------------------------------------
# ■ 目的
# - 誤削除・上書きの復旧
# - 監査・履歴保持
resource "aws_s3_bucket_versioning" "app" {
  bucket = aws_s3_bucket.app.id

  versioning_configuration {
    status = "Enabled"
  }
}

# ------------------------------------------------------------
# Server-side encryption
# ------------------------------------------------------------
# ■ 目的
# - 保存データの自動暗号化（AES256）
# - アプリ側で暗号化を意識させない
resource "aws_s3_bucket_server_side_encryption_configuration" "app" {
  bucket = aws_s3_bucket.app.id

  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

# ------------------------------------------------------------
# Public Access Block (最重要)
# ------------------------------------------------------------
# ■ 目的
# - S3の事故で最も多い「公開バケット化」を防ぐ
#
# ■ 効果
# - ACL無効
# - policy公開禁止
# - インターネット公開完全防止
resource "aws_s3_bucket_public_access_block" "app" {
  bucket = aws_s3_bucket.app.id

  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

# ------------------------------------------------------------
# Deny insecure transport (HTTP強制拒否)
# ------------------------------------------------------------
# ■ 目的
# - HTTPS強制
# - MITM攻撃防止
#
# ■ 重要ポイント
# - allowではなくDenyで強制（セキュリティベストプラクティス）
data "aws_iam_policy_document" "deny_insecure_transport" {
  statement {
    sid    = "DenyInsecureTransport"
    effect = "Deny"

    principals {
      type        = "*"
      identifiers = ["*"]
    }

    actions = ["s3:*"]

    resources = [
      aws_s3_bucket.app.arn,
      "${aws_s3_bucket.app.arn}/*"
    ]

    condition {
      test     = "Bool"
      variable = "aws:SecureTransport"
      values   = ["false"]
    }
  }
}

# ------------------------------------------------------------
# Attach bucket policy
# ------------------------------------------------------------
# ■ 目的
# - HTTPS強制ルールの適用
# - バケット単位でセキュリティ統制
resource "aws_s3_bucket_policy" "app" {
  bucket = aws_s3_bucket.app.id
  policy = data.aws_iam_policy_document.deny_insecure_transport.json
}
