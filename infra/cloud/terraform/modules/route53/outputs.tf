output "fqdn" {
  description = "Application FQDN registered in Route53."
  value       = aws_route53_record.app_a.fqdn
}