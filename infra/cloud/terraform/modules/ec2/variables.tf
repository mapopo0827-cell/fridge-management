variable "project" {
  description = "Project identifier used for resource naming."
  type        = string
}

variable "environment" {
  description = "Environment identifier (dev/stg/prod)."
  type        = string
}

variable "subnet_id" {
  description = "Subnet ID where EC2 instance is placed."
  type        = string
}

variable "ami_id" {
  description = "AMI ID for EC2 instance."
  type        = string
}

variable "instance_type" {
  description = "EC2 instance type."
  type        = string
}

variable "key_name" {
  description = "Optional EC2 key pair name. Prefer SSM over SSH in this architecture."
  type        = string
  default     = null
}

variable "iam_instance_profile" {
  description = "EC2 instance profile name created by IAM module."
  type        = string
}

variable "security_group_id" {
  description = "Security group ID created by the network module."
  type        = string
}

variable "user_data" {
  description = "Bootstrap user data script rendered by root module."
  type        = string
}