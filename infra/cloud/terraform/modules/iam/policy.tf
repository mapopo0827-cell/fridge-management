data "aws_iam_policy_document" "app_s3_access" {
  statement {
    sid    = "AllowListBucket"
    effect = "Allow"

    actions = [
      "s3:ListBucket"
    ]

    resources = [
      "arn:aws:s3:::${var.s3_bucket_name}"
    ]
  }

  statement {
    sid    = "AllowObjectReadWrite"
    effect = "Allow"

    actions = [
      "s3:GetObject",
      "s3:PutObject"
    ]

    resources = [
      "arn:aws:s3:::${var.s3_bucket_name}/*"
    ]
  }
}

resource "aws_iam_policy" "app_s3_access" {
  name        = "${var.project}-${var.environment}-app-s3-access"
  description = "Allow AppRole to access only the application bucket."
  policy      = data.aws_iam_policy_document.app_s3_access.json
}

resource "aws_iam_role_policy_attachment" "app_role_s3_access" {
  role       = aws_iam_role.app_role.name
  policy_arn = aws_iam_policy.app_s3_access.arn
}

data "aws_iam_policy_document" "ec2_operator_permissions" {
  statement {
    sid    = "AllowEc2Operations"
    effect = "Allow"

    actions = [
      "ec2:StartInstances",
      "ec2:StopInstances",
      "ec2:DescribeInstances"
    ]

    resources = ["*"]
  }
}

resource "aws_iam_policy" "ec2_operator_permissions" {
  name        = "${var.project}-${var.environment}-ec2-operator"
  description = "Allow EC2 operator role to start/stop/describe instances."
  policy      = data.aws_iam_policy_document.ec2_operator_permissions.json
}

resource "aws_iam_role_policy_attachment" "ec2_operator_policy_attachment" {
  role       = aws_iam_role.ec2_operator_role.name
  policy_arn = aws_iam_policy.ec2_operator_permissions.arn
}

data "aws_iam_policy_document" "assume_operator_role" {
  statement {
    sid    = "AllowAssumeEc2OperatorRole"
    effect = "Allow"

    actions = [
      "sts:AssumeRole"
    ]

    resources = [
      aws_iam_role.ec2_operator_role.arn
    ]
  }
}

resource "aws_iam_policy" "assume_operator_role" {
  name        = "${var.project}-${var.environment}-assume-operator-role"
  description = "Allow Developer group members to assume EC2OperatorRole."
  policy      = data.aws_iam_policy_document.assume_operator_role.json
}
