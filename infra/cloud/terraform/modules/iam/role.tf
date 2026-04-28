data "aws_iam_policy_document" "app_role_trust" {
  statement {
    sid     = "AllowEc2AssumeRole"
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["ec2.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "app_role" {
  name               = var.app_role_name
  assume_role_policy = data.aws_iam_policy_document.app_role_trust.json

  tags = {
    Project     = var.project
    Environment = var.environment
    Role        = "app"
  }
}

resource "aws_iam_instance_profile" "app_instance_profile" {
  name = "${var.app_role_name}InstanceProfile"
  role = aws_iam_role.app_role.name
}

data "aws_iam_policy_document" "ec2_operator_role_trust" {
  statement {
    sid     = "AllowDevUserAssumeRole"
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "AWS"
      identifiers = [aws_iam_user.dev_user.arn]
    }
  }
}

resource "aws_iam_role" "ec2_operator_role" {
  name               = var.ec2_operator_role_name
  assume_role_policy = data.aws_iam_policy_document.ec2_operator_role_trust.json

  tags = {
    Project     = var.project
    Environment = var.environment
    Role        = "human-operator"
  }
}

resource "aws_iam_openid_connect_provider" "github_actions" {
  url = "https://token.actions.githubusercontent.com"

  client_id_list = ["sts.amazonaws.com"]
  thumbprint_list = [
    var.github_oidc_thumbprint
  ]

  tags = {
    Project     = var.project
    Environment = var.environment
  }
}

data "aws_iam_policy_document" "deploy_role_trust" {
  statement {
    sid     = "AllowGitHubActionsAssumeRole"
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github_actions.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:${var.github_org}/${var.github_repo}:ref:refs/heads/${var.github_branch}"]
    }
  }
}

resource "aws_iam_role" "deploy_role" {
  name               = var.deploy_role_name
  assume_role_policy = data.aws_iam_policy_document.deploy_role_trust.json

  tags = {
    Project     = var.project
    Environment = var.environment
    Role        = "deploy"
  }
}
