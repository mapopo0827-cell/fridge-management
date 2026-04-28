variable "project" {
  description = "Project identifier used for naming IAM resources."
  type        = string
}

variable "environment" {
  description = "Environment name (dev/stg/prod)."
  type        = string
}

variable "dev_user_name" {
  description = "IAM user name for human operator."
  type        = string
  default     = "dev-user"
}

variable "developer_group_name" {
  description = "IAM group name for developers."
  type        = string
  default     = "Developer"
}

variable "app_role_name" {
  description = "IAM role name assumed by EC2 app workload."
  type        = string
  default     = "AppRole"
}

variable "ec2_operator_role_name" {
  description = "IAM role name for human EC2 operation."
  type        = string
  default     = "EC2OperatorRole"
}

variable "deploy_role_name" {
  description = "IAM role name for GitHub Actions OIDC deployments."
  type        = string
  default     = "DeployRole"
}

variable "s3_bucket_name" {
  description = "S3 bucket name for application uploads."
  type        = string
}

variable "github_org" {
  description = "GitHub organization or owner for OIDC trust."
  type        = string
}

variable "github_repo" {
  description = "GitHub repository name for OIDC trust."
  type        = string
}

variable "github_branch" {
  description = "GitHub branch allowed to assume DeployRole."
  type        = string
  default     = "main"
}

variable "github_oidc_thumbprint" {
  description = "Thumbprint for GitHub Actions OIDC provider certificate chain."
  type        = string
  default     = "6938fd4d98bab03faadb97b34396831e3780aea1"
}

resource "aws_iam_user" "dev_user" {
  name = var.dev_user_name
  path = "/"

  tags = {
    Project     = var.project
    Environment = var.environment
    Role        = "human-operator"
  }
}

resource "aws_iam_user_group_membership" "dev_user_membership" {
  user   = aws_iam_user.dev_user.name
  groups = [aws_iam_group.developer.name]
}
