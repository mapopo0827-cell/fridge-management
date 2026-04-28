resource "aws_iam_group" "developer" {
  name = var.developer_group_name
  path = "/"
}

resource "aws_iam_group_policy_attachment" "developer_assume_operator_role" {
  group      = aws_iam_group.developer.name
  policy_arn = aws_iam_policy.assume_operator_role.arn
}

resource "aws_iam_group_policy_attachment" "developer_mfa_enforcement" {
  group      = aws_iam_group.developer.name
  policy_arn = aws_iam_policy.mfa_enforcement.arn
}
