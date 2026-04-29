output "ec2_security_group_id" {
  description = "Security group ID for EC2 Docker host."
  value       = aws_security_group.ec2.id
}

output "cloudfront_prefix_list_id" {
  description = "Managed prefix list ID used to allow only CloudFront ingress."
  value       = data.aws_ec2_managed_prefix_list.cloudfront_origin_facing.id
}