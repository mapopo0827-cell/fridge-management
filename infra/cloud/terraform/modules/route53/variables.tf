variable "zone_id" {
  description = "Route53 hosted zone ID."
  type        = string
}

variable "app_domain_name" {
  description = "Application record name."
  type        = string
}

variable "cloudfront_domain_name" {
  description = "CloudFront domain name target."
  type        = string
}

variable "cloudfront_hosted_zone_id" {
  description = "CloudFront hosted zone ID target."
  type        = string
}