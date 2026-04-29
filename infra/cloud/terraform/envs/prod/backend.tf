terraform {
  backend "s3" {
    bucket         = "fridge-management-terraform-state-prod"
    key            = "dev/core.tfstate"
    region         = "ap-northeast-1"
    dynamodb_table = "fridge-management-terraform-locks"
    encrypt        = true
  }
}
