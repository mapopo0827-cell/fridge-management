terraform {
  required_version = ">= 1.6.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

module "iam" {
  source = "../../modules/iam"

  project     = var.project
  environment = var.environment

  dev_user_name         = var.dev_user_name
  developer_group_name  = var.developer_group_name
  app_role_name         = var.app_role_name
  ec2_operator_role_name = var.ec2_operator_role_name
  deploy_role_name      = var.deploy_role_name

  s3_bucket_name = var.s3_bucket_name
  github_org     = var.github_org
  github_repo    = var.github_repo
  github_branch  = var.github_branch
}

output "dev_user_arn" {
  value = module.iam.dev_user_arn
}

output "app_instance_profile_name" {
  value = module.iam.app_instance_profile_name
}

output "ec2_operator_role_arn" {
  value = module.iam.ec2_operator_role_arn
}

output "deploy_role_arn" {
  value = module.iam.deploy_role_arn
}
