data "aws_ec2_managed_prefix_list" "cloudfront_origin_facing" {
  name = "com.amazonaws.global.cloudfront.origin-facing"
}

# App-tier security group: origin connectivity only (CloudFront).
resource "aws_security_group" "app" {
  name        = "${var.project}-${var.environment}-app-sg"
  description = "Ingress from CloudFront origin-facing network"
  vpc_id      = var.vpc_id

  ingress {
    description     = "HTTP from CloudFront"
    from_port       = 80
    to_port         = 80
    protocol        = "tcp"
    prefix_list_ids = [data.aws_ec2_managed_prefix_list.cloudfront_origin_facing.id]
  }

  egress {
    description = "Allow all outbound"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "${var.project}-${var.environment}-app-sg"
    Project     = var.project
    Environment = var.environment
    Role        = "app-tier"
  }
}

# Admin security group: SSM Session Manager (intentionally no SSH ingress).
resource "aws_security_group" "admin" {
  name        = "${var.project}-${var.environment}-admin-sg"
  description = "Admin and SSM access for debugging"
  vpc_id      = var.vpc_id

  # No ingress: SSM uses agent outbound only (VPC endpoint or NAT).

  egress {
    description = "Allow all outbound for SSM and system calls"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name        = "${var.project}-${var.environment}-admin-sg"
    Project     = var.project
    Environment = var.environment
    Role        = "admin"
  }
}