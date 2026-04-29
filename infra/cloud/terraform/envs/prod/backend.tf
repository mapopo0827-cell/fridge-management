terraform {
  backend "s3" {
    bucket         = "fridge-management-terraform-state-dev"
    key            = "dev/core.tfstate"
    region         = "ap-northeast-1"
    dynamodb_table = "fridge-management-terraform-locks"
    encrypt        = true
  }
}
