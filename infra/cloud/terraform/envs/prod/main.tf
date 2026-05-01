terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.6"
    }
  }
}

# ============================================================
# AWS Provider (Primary Region)
# ============================================================
# ■ 役割
# - 本番リソースのデフォルトリージョン
# - EC2 / S3 / Route53 などの基盤リソース管理
#
# ■ 設計意図
# - 全リソースに統一タグを付与し、コスト・監査追跡を容易にする
# ============================================================
provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}

# ============================================================
# AWS Provider (us-east-1)
# ============================================================
# ■ 役割
# - CloudFront用ACM証明書は us-east-1 固定要件
#
# ■ 注意
# - CloudFrontはグローバルサービスだが証明書は必ずus-east-1
# ============================================================
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}

# ============================================================
# Route53 Hosted Zone (Read Only)
# ============================================================
# ■ 設計思想
# - DNSゾーンは既存インフラとして扱う
# - Terraformでは"参照のみ"とし破壊リスクを排除
# ============================================================
data "aws_route53_zone" "main" {
  zone_id      = var.route53_zone_id
  private_zone = false
}

# ============================================================
# Origin Verification Token
# ============================================================
# ■ 目的
# - CloudFront以外からの直接アクセスを防止
# - Nginxでヘッダ検証に利用
# ============================================================
resource "random_string" "origin_verify" {
  length  = 32
  special = false
  upper   = false
}

# ============================================================
# EC2 Bootstrap Template
# ============================================================
# ■ 役割
# - EC2起動時にDocker / Nginx / Composeをセットアップ
#
# ■ 注意
# - user_dataに運用ロジックを入れすぎると保守性が低下する
# ============================================================
locals {
  ec2_user_data = templatefile("${path.root}/../../user_data/ec2_bootstrap.sh", {
    compose_config_bucket      = var.compose_config_bucket_name
    compose_config_key         = var.compose_config_key
    origin_verify_header_value = random_string.origin_verify.result
  })
}

# ============================================================
# ACM Certificate (CloudFront requirement)
# ============================================================
# ■ 注意
# - CloudFront用証明書は us-east-1 固定
# - DNS検証方式で自動検証
# ============================================================
resource "aws_acm_certificate" "cloudfront" {
  provider = aws.us_east_1

  domain_name       = var.app_domain_name
  validation_method = "DNS"

  tags = {
    Name = "${var.project}-${var.environment}-cloudfront-cert"
  }
}

# ============================================================
# ACM DNS Validation Records
# ============================================================
# ■ 役割
# - Route53に検証レコードを自動作成
# - ACM証明書の所有権確認用
# ============================================================
resource "aws_route53_record" "acm_validation" {
  for_each = {
    for dvo in aws_acm_certificate.cloudfront.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  zone_id = data.aws_route53_zone.main.zone_id
  name    = each.value.name
  type    = each.value.type
  records = [each.value.record]
  ttl     = 60
}

# ============================================================
# ACM Certificate Validation
# ============================================================
# ■ 目的
# - DNS検証が完了するまで待機
# - CloudFront作成前提条件
# ============================================================
resource "aws_acm_certificate_validation" "cloudfront" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.cloudfront.arn

  validation_record_fqdns = [
    for r in aws_route53_record.acm_validation :
    r.fqdn
  ]

  depends_on = [
    aws_route53_record.acm_validation,
    aws_acm_certificate.cloudfront
  ]
}

# ============================================================
# S3 Module (Storage Layer)
# ============================================================
# ■ 役割
# - アップロードファイル保管
# - アプリケーションデータストレージ
# ============================================================
module "s3" {
  source = "../../modules/s3"

  bucket_name_prefix = var.s3_bucket_name_prefix
  project            = var.project
  environment        = var.environment
}

# ============================================================
# Network Module (Security Groups)
# ============================================================
module "network" {
  source = "../../modules/network"

  project     = var.project
  environment = var.environment
  vpc_id      = var.vpc_id
}

# ============================================================
# IAM Module (EC2 Role)
# ============================================================
# ■ 役割
# - EC2に最小権限IAMロールを付与
# - S3 / CloudWatch / SSMアクセス制御
# ============================================================
module "iam" {
  source = "../../modules/iam"

  project                    = var.project
  environment                = var.environment
  aws_region                 = var.aws_region
  compose_config_bucket_name = var.compose_config_bucket_name
  compose_config_key         = var.compose_config_key
  storage_bucket_arn         = module.s3.bucket_arn
  enable_cloudwatch_logs     = var.enable_cloudwatch_logs
  enable_app_storage_access  = var.enable_app_storage_access
}

# ============================================================
# EC2 (Application Host)
# ============================================================
# ■ 役割
# - Docker runtimeホスト
# - nginxリバースプロキシ
#
# ■ 注意
# - 本構成はEC2単体運用（スケール設計は別途必要）
# ============================================================
module "ec2" {
  source = "../../modules/ec2"

  project              = var.project
  environment          = var.environment
  subnet_id            = var.subnet_id
  ami_id               = var.ami_id
  instance_type        = var.instance_type
  key_name             = var.key_name
  iam_instance_profile = module.iam.instance_profile_name
  security_group_ids   = [module.network.app_security_group_id]
  user_data            = local.ec2_user_data
}

# ============================================================
# CloudFront (Edge Layer)
# ============================================================
# ■ 役割
# - CDN + TLS終端
# - グローバルアクセラレーション
#
# ■ アーキテクチャ
# CloudFront → EC2(origin)
# ============================================================
module "cloudfront" {
  source = "../../modules/cloudfront"

  project                    = var.project
  environment                = var.environment
  app_domain_name            = var.app_domain_name
  origin_domain_name         = module.ec2.public_dns
  acm_certificate_arn        = aws_acm_certificate_validation.cloudfront.certificate_arn
  origin_verify_header_value = random_string.origin_verify.result
  origin_shield_region       = var.origin_shield_region
  price_class                = var.cloudfront_price_class
}

# ============================================================
# Route53 (DNS Mapping)
# ============================================================
# ■ 役割
# - CloudFrontへのエイリアス設定
# - A / AAAA レコードでIPv4/IPv6対応
# ============================================================
module "route53" {
  source = "../../modules/route53"

  zone_id                   = data.aws_route53_zone.main.zone_id
  app_domain_name           = var.app_domain_name
  cloudfront_domain_name    = module.cloudfront.domain_name
  cloudfront_hosted_zone_id = module.cloudfront.hosted_zone_id
}

# ============================================================
# Output
# ============================================================
output "application_fqdn" {
  value = module.route53.fqdn
}
