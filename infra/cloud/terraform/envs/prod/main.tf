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

resource "aws_route53_zone" "main" {
  name = var.route53_zone_name
}

locals {
  ec2_user_data = templatefile("${path.root}/../../user_data/ec2_bootstrap.sh", {
    compose_config_bucket     = var.compose_config_bucket_name
    compose_config_key        = var.compose_config_key
    origin_verify_header_value = random_string.origin_verify.result
  })
}

resource "random_string" "origin_verify" {
  length  = 32
  special = false
  upper   = false
}

resource "aws_acm_certificate" "cloudfront" {
  provider = aws.us_east_1

  domain_name       = var.app_domain_name
  validation_method = "DNS"

  tags = {
    Name = "${var.project}-${var.environment}-cloudfront-cert"
  }
}

resource "aws_route53_record" "acm_validation" {
  for_each = {
    for dvo in aws_acm_certificate.cloudfront.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  zone_id = aws_route53_zone.main.zone_id
  name    = each.value.name
  type    = each.value.type
  records = [each.value.record]
  ttl     = 60
}

resource "aws_acm_certificate_validation" "cloudfront" {
  provider = aws.us_east_1

  certificate_arn         = aws_acm_certificate.cloudfront.arn
  validation_record_fqdns = [for record in aws_route53_record.acm_validation : record.fqdn]
}

module "s3" {
  source = "../../modules/s3"

  bucket_name_prefix = var.s3_bucket_name_prefix
  project            = var.project
  environment        = var.environment
}

module "network" {
  source = "../../modules/network"

  project     = var.project
  environment = var.environment
  vpc_id      = var.vpc_id
}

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

module "route53" {
  source = "../../modules/route53"

  zone_id                   = aws_route53_zone.main.zone_id
  app_domain_name           = var.app_domain_name
  cloudfront_domain_name    = module.cloudfront.domain_name
  cloudfront_hosted_zone_id = module.cloudfront.hosted_zone_id
}

output "cloudfront_domain_name" {
  value = module.cloudfront.domain_name
}

output "application_fqdn" {
  value = module.route53.fqdn
}
