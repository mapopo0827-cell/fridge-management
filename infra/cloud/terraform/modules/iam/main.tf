# IAM separation: this module manages only workload IAM for EC2.
# Terraform execution role/user permissions are intentionally out of scope.
data "aws_caller_identity" "current" {}

resource "aws_iam_role" "ec2_app" {
  name = "${var.project}-${var.environment}-ec2-app-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "ec2.amazonaws.com"
        }
        Action = "sts:AssumeRole"
      }
    ]
  })

  tags = {
    Project     = var.project
    Environment = var.environment
    Role        = "ec2-app"
  }
}

resource "aws_iam_instance_profile" "ec2_app" {
  name = "${var.project}-${var.environment}-ec2-app-profile"
  role = aws_iam_role.ec2_app.name
}

resource "aws_iam_role_policy_attachment" "ssm_core" {
  role       = aws_iam_role.ec2_app.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}

resource "aws_iam_role_policy" "compose_config_read" {
  name = "${var.project}-${var.environment}-compose-config-read"
  role = aws_iam_role.ec2_app.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AllowReadComposeConfig"
        Effect = "Allow"
        Action = [
          "s3:GetObject"
        ]
        Resource = [
          "arn:aws:s3:::${var.compose_config_bucket_name}/${var.compose_config_key}"
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy" "app_storage_minimum" {
  count = var.enable_app_storage_access ? 1 : 0

  name = "${var.project}-${var.environment}-app-storage-minimum"
  role = aws_iam_role.ec2_app.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AllowListStorageBucket"
        Effect = "Allow"
        Action = [
          "s3:ListBucket"
        ]
        Resource = [
          var.storage_bucket_arn
        ]
      },
      {
        Sid    = "AllowStorageObjectReadWrite"
        Effect = "Allow"
        Action = [
          "s3:GetObject",
          "s3:PutObject"
        ]
        Resource = [
          "${var.storage_bucket_arn}/*"
        ]
      }
    ]
  })
}

resource "aws_iam_role_policy" "cloudwatch_logs_minimum" {
  count = var.enable_cloudwatch_logs ? 1 : 0

  name = "${var.project}-${var.environment}-cloudwatch-logs-minimum"
  role = aws_iam_role.ec2_app.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "AllowCreateLogGroup"
        Effect = "Allow"
        Action = [
          "logs:CreateLogGroup"
        ]
        Resource = [
          "arn:aws:logs:${var.aws_region}:${data.aws_caller_identity.current.account_id}:*"
        ]
      },
      {
        Sid    = "AllowWriteAppLogStream"
        Effect = "Allow"
        Action = [
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = [
          "arn:aws:logs:${var.aws_region}:${data.aws_caller_identity.current.account_id}:log-group:/aws/ec2/${var.project}-${var.environment}-app*:*"
        ]
      }
    ]
  })
}