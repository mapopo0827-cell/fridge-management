data "aws_iam_policy_document" "mfa_enforcement" {
  statement {
    sid    = "DenyAllWithoutMFA"
    effect = "Deny"

    not_actions = [
      "iam:CreateVirtualMFADevice",
      "iam:EnableMFADevice",
      "iam:GetUser",
      "iam:ListMFADevices",
      "sts:GetSessionToken"
    ]

    resources = ["*"]

    condition {
      test     = "BoolIfExists"
      variable = "aws:MultiFactorAuthPresent"
      values   = ["false"]
    }
  }
}

resource "aws_iam_policy" "mfa_enforcement" {
  name        = "${var.project}-${var.environment}-mfa-enforcement"
  description = "Deny all non-essential actions when MFA is not present."
  policy      = data.aws_iam_policy_document.mfa_enforcement.json
}
