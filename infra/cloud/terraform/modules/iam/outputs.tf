output "ec2_role_name" {
  description = "EC2 workload IAM role name."
  value       = aws_iam_role.ec2_app.name
}

output "ec2_role_arn" {
  description = "EC2 workload IAM role ARN."
  value       = aws_iam_role.ec2_app.arn
}

output "instance_profile_name" {
  description = "Created EC2 workload instance profile name."
  value       = aws_iam_instance_profile.ec2_app.name
}

output "instance_profile_arn" {
  description = "Created EC2 workload instance profile ARN."
  value       = aws_iam_instance_profile.ec2_app.arn
}