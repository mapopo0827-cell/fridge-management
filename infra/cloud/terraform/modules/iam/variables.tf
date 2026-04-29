variable "project" {
  description = "Project identifier for naming and tags."
  type        = string
}

variable "environment" {
  description = "Environment identifier for naming and tags."
  type        = string
}

variable "aws_region" {
  description = "AWS region for CloudWatch Logs ARN construction."
  type        = string
}

variable "compose_config_bucket_name" {
  description = "S3 bucket name that stores docker-compose.prod.yml."
  type        = string
}

variable "compose_config_key" {
  description = "S3 object key for docker-compose.prod.yml."
  type        = string
}

variable "storage_bucket_arn" {
  description = "S3 storage bucket ARN for signed upload/download flow."
  type        = string
}

variable "enable_cloudwatch_logs" {
  description = "Enable minimum CloudWatch Logs write policy for EC2 workload."
  type        = bool
  default     = true
}

variable "enable_app_storage_access" {
  description = "Allow EC2 workload to read/write storage bucket objects for signed URL workflows."
  type        = bool
  default     = true
}