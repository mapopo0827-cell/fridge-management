output "app_security_group_id" {
  description = "Application-tier security group ID (CloudFront origin)."
  value       = aws_security_group.app.id
}

output "admin_security_group_id" {
  description = "Admin security group ID (SSM Session Manager)."
  value       = aws_security_group.admin.id
}

output "cloudfront_prefix_list_id" {
  description = "Managed prefix list ID used to allow only CloudFront ingress."
  value       = data.aws_ec2_managed_prefix_list.cloudfront_origin_facing.id
}