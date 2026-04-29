output "distribution_id" {
  description = "CloudFront distribution ID."
  value       = aws_cloudfront_distribution.cdn.id
}

output "domain_name" {
  description = "CloudFront domain name."
  value       = aws_cloudfront_distribution.cdn.domain_name
}

output "hosted_zone_id" {
  description = "CloudFront hosted zone ID used by Route53 alias."
  value       = aws_cloudfront_distribution.cdn.hosted_zone_id
}