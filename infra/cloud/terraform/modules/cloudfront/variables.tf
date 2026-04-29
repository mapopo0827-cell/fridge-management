variable "project" {
  description = "Project identifier for naming and tags."
  type        = string
}

variable "environment" {
  description = "Environment identifier for naming and tags."
  type        = string
}

variable "app_domain_name" {
  description = "Application FQDN attached to CloudFront alias."
  type        = string
}

variable "origin_domain_name" {
  description = "Origin domain name (EC2 public DNS)."
  type        = string
}

variable "acm_certificate_arn" {
  description = "ACM certificate ARN from us-east-1 for CloudFront viewer TLS."
  type        = string
}

variable "origin_verify_header_value" {
  description = "Secret header value CloudFront sends to origin."
  type        = string
}

variable "origin_shield_region" {
  description = "Origin Shield region for CloudFront."
  type        = string
}

variable "price_class" {
  description = "CloudFront price class."
  type        = string
  default     = "PriceClass_200"
}