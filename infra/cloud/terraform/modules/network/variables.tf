variable "project" {
  description = "Project identifier for tags and naming."
  type        = string
}

variable "environment" {
  description = "Environment identifier for tags and naming."
  type        = string
}

variable "vpc_id" {
  description = "Target VPC ID for security groups."
  type        = string
}

variable "enable_admin_sg" {
  description = "Create admin security group for SSM Session Manager access."
  type        = bool
  default     = true
}