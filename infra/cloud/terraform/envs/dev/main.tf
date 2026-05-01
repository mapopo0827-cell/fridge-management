terraform {
  required_version = ">= 1.6.0"

  # 使用するプロバイダのバージョンを固定し、環境差分を防ぐ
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

# ----------------------------
# AWS Provider (通常リージョン)
# ----------------------------
provider "aws" {
  region = var.aws_region

  # 全リソースに強制タグ付与（コスト管理・監査用）
  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}

# ----------------------------
# CloudFront証明書専用リージョン
# （CloudFrontは us-east-1 固定仕様）
# ----------------------------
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

# ----------------------------
# Route53 Zone参照（既存ドメイン前提）
# ❗ zoneをTerraform管理しないのが本番ベストプラクティス
# ----------------------------
data "aws_route53_zone" "selected" {
  name         = var.route53_zone_name
  private_zone = false
}

# ----------------------------
# CloudFrontオリジン保護用シークレットヘッダ生成
# （CloudFront以外からの直接アクセス防止）
# ----------------------------
resource "random_string" "origin_verify" {
  length  = 32
  special = false
  upper   = false
}

# ----------------------------
# ACM証明書（CloudFront用）
# ※ us-east-1固定が必須
# ----------------------------
resource "aws_acm_certificate" "cloudfront" {
  provider = aws.us_east_1

  domain_name       = var.app_domain_name
  validation_method = "DNS"

  # 置き換え時のダウンタイム防止
  lifecycle {
    create_before_destroy = true
  }

  tags = {
    Name = "${var.project}-${var.environment}-cloudfront-cert"
  }
}

# ----------------------------
# ACM DNS検証レコード
# Route53に自動登録して証明書検証を完結させる
# ----------------------------
resource "aws_route53_record" "acm_validation" {
  for_each = {
    for dvo in aws_acm_certificate.cloudfront.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  zone_id = data.aws_route53_zone.selected.zone_id
  name    = each.value.name
  type    = each.value.type
  records = [each.value.record]
  ttl     = 60

  # 検証失敗時のリプレイス安全性
  lifecycle {
    create_before_destroy = true
  }
}

# ----------------------------
# ACM証明書の検証完了待ち
# CloudFront作成前に必須
# ----------------------------
resource "aws_acm_certificate_validation" "cloudfront" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.cloudfront.arn
  validation_record_fqdns = [for record in aws_route53_record.acm_validation : record.fqdn]

  # DNS反映遅延対策
  timeouts {
    create = "5m"
  }

  depends_on = [aws_route53_record.acm_validation]
}

# ----------------------------
# S3 Module（アップロード用途）
# ----------------------------
module "s3" {
  source = "../../modules/s3"

  bucket_name_prefix = var.s3_bucket_name_prefix
  project            = var.project
  environment        = var.environment
}

# ----------------------------
# Network Module（SG管理）
# ----------------------------
module "network" {
  source = "../../modules/network"

  project            = var.project
  environment        = var.environment
  vpc_id             = var.vpc_id
  enable_admin_sg    = var.enable_admin_sg
}

# ----------------------------
# IAM Module（EC2権限分離）
# ----------------------------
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

# ----------------------------
# EC2 Module（アプリ実行基盤）
# ----------------------------
module "ec2" {
  source = "../../modules/ec2"

  project              = var.project
  environment          = var.environment
  subnet_id            = var.subnet_id
  ami_id               = var.ami_id
  instance_type        = var.instance_type
  key_name             = var.key_name
  iam_instance_profile = module.iam.instance_profile_name
  security_group_ids   = compact([
    module.network.app_security_group_id,
    module.network.admin_security_group_id
  ])
  user_data = local.ec2_user_data

  # ネットワーク作成後に起動させる安全設計
  depends_on = [module.network]
}

# ----------------------------
# CloudFront（エッジ + WAF代替構成）
# ----------------------------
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

# ----------------------------
# Route53（DNS最終接続）
# ----------------------------
module "route53" {
  source = "../../modules/route53"

  zone_id                   = data.aws_route53_zone.selected.zone_id
  app_domain_name           = var.app_domain_name
  cloudfront_domain_name    = module.cloudfront.domain_name
  cloudfront_hosted_zone_id = module.cloudfront.hosted_zone_id
}

# ----------------------------
# Outputs（CI/CD・運用用）
# ----------------------------

output "ec2_public_ip" {
  description = "Public IP of application EC2 instance."
  value       = module.ec2.public_ip
}

output "ec2_public_dns" {
  description = "Public DNS of EC2 origin host."
  value       = module.ec2.public_dns
}

output "network_app_security_group_id" {
  description = "App-tier security group ID."
  value       = module.network.app_security_group_id
}

output "network_admin_security_group_id" {
  description = "Admin security group ID."
  value       = module.network.admin_security_group_id
}

output "s3_bucket_name" {
  description = "S3 bucket name for application uploads."
  value       = module.s3.bucket_name
}

output "s3_bucket_arn" {
  description = "S3 bucket ARN for application uploads."
  value       = module.s3.bucket_arn
}

output "ec2_instance_profile_name" {
  description = "EC2 instance profile managed by IAM module."
  value       = module.iam.instance_profile_name
}

output "cloudfront_domain_name" {
  description = "CloudFront distribution domain name."
  value       = module.cloudfront.domain_name
}

output "application_fqdn" {
  description = "Route53 application DNS name fronted by CloudFront."
  value       = module.route53.fqdn
}
