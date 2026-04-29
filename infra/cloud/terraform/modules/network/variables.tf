variable "project" {
  description = "Project identifier for tags and naming."
  type        = string
}

variable "environment" {
  description = "Environment identifier for tags and naming."
  type        = string
}

variable "vpc_id" {
  description = "Target VPC ID for the EC2 security group."
  type        = string
}