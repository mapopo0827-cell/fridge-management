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

variable "vpc_id" {
  description = "VPC ID where EC2 and security group are created."
  type        = string
}

variable "subnet_id" {
  description = "Public subnet ID for EC2 instance placement."
  type        = string
}

variable "ami_id" {
  description = "AMI ID for EC2 instance."
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type for app host."
  type        = string
  default     = "t3.medium"
}

variable "key_name" {
  description = "Optional EC2 key pair name. Session Manager is the primary access method."
  type        = string
  default     = null
}

variable "enable_cloudwatch_logs" {
  description = "Attach minimum CloudWatch Logs write permissions to EC2 role."
  type        = bool
  default     = true
}

variable "enable_app_storage_access" {
  description = "Allow EC2 workload read/write access to private app storage bucket."
  type        = bool
  default     = true
}

variable "route53_zone_name" {
  description = "Public Route53 hosted zone name (for example: example.com)."
  type        = string
}

variable "app_domain_name" {
  description = "Application FQDN served by CloudFront and managed in Route53 (for example: app.example.com)."
  type        = string
}

variable "compose_config_bucket_name" {
  description = "S3 bucket storing docker-compose.prod.yml for bootstrap."
  type        = string
}

variable "compose_config_key" {
  description = "S3 object key for docker-compose.prod.yml."
  type        = string
  default     = "docker-compose.prod.yml"
}

variable "origin_shield_region" {
  description = "CloudFront Origin Shield region."
  type        = string
  default     = "ap-northeast-1"
}

variable "cloudfront_price_class" {
  description = "CloudFront price class."
  type        = string
  default     = "PriceClass_200"
}

variable "enable_admin_sg" {
  description = "Enable admin security group for SSM Session Manager."
  type        = bool
  default     = true
}

variable "s3_bucket_name_prefix" {
  description = "Prefix for S3 bucket name. Random suffix is appended by module."
  type        = string
}
