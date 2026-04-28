variable "aws_region" {
  description = "AWS region for dev environment."
  type        = string
  default     = "ap-northeast-1"
}

variable "project" {
  description = "Project identifier."
  type        = string
  default     = "fridge-management"
}

variable "environment" {
  description = "Deployment environment name."
  type        = string
  default     = "dev"
}

variable "dev_user_name" {
  description = "IAM user name for operator."
  type        = string
  default     = "dev-user"
}

variable "developer_group_name" {
  description = "Developer IAM group name."
  type        = string
  default     = "Developer"
}

variable "app_role_name" {
  description = "IAM role name for application on EC2."
  type        = string
  default     = "AppRole"
}

variable "ec2_operator_role_name" {
  description = "IAM role name for EC2 operation by humans."
  type        = string
  default     = "EC2OperatorRole"
}

variable "deploy_role_name" {
  description = "IAM role name for CI/CD deploy."
  type        = string
  default     = "DeployRole"
}

variable "s3_bucket_name" {
  description = "Application upload bucket name (exact name, no wildcard)."
  type        = string
}

variable "github_org" {
  description = "GitHub org/owner for OIDC trust."
  type        = string
}

variable "github_repo" {
  description = "GitHub repository for OIDC trust."
  type        = string
}

variable "github_branch" {
  description = "GitHub branch for OIDC trust."
  type        = string
  default     = "main"
}
