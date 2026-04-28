output "dev_user_arn" {
  description = "ARN of the IAM user for human operation."
  value       = aws_iam_user.dev_user.arn
}

output "developer_group_name" {
  description = "Developer IAM group name."
  value       = aws_iam_group.developer.name
}

output "app_role_arn" {
  description = "ARN of AppRole assumed by EC2."
  value       = aws_iam_role.app_role.arn
}

output "app_instance_profile_name" {
  description = "Instance profile to attach to EC2 for AppRole access."
  value       = aws_iam_instance_profile.app_instance_profile.name
}

output "ec2_operator_role_arn" {
  description = "ARN of EC2OperatorRole assumed by dev-user."
  value       = aws_iam_role.ec2_operator_role.arn
}

output "deploy_role_arn" {
  description = "ARN of DeployRole assumed from GitHub Actions OIDC."
  value       = aws_iam_role.deploy_role.arn
}

output "github_oidc_provider_arn" {
  description = "ARN of GitHub Actions OIDC provider."
  value       = aws_iam_openid_connect_provider.github_actions.arn
}
