terraform {
  backend "s3" {

    # ------------------------------------------------------------
    # Terraform State Storage (S3 Backend)
    # ------------------------------------------------------------
    # ■ 目的
    # - TerraformのstateをローカルではなくS3で一元管理する
    # - チーム開発・CI/CD実行時の状態共有を保証する
    #
    # ■ なぜS3か
    # - 高可用性（99.999999999% durability）
    # - IAMでアクセス制御可能
    # - バージョニング対応
    #
    # ------------------------------------------------------------
    bucket = "fridge-management-terraform-state-prod"

    # ■ stateファイルの保存パス
    # - 環境ごとに分離することで衝突防止
    # - prod / dev / stg の混在を防ぐ
    key = "prod/core.tfstate"

    # ■ S3バケットのリージョン
    # - stateアクセスのレイテンシ最適化
    # - 実運用リージョンと合わせるのが基本
    region = "ap-northeast-1"

    # ------------------------------------------------------------
    # State Locking (DynamoDB)
    # ------------------------------------------------------------
    # ■ 目的
    # - 同時applyによるstate破損防止
    # - CI/CD・手動操作の競合防止
    #
    # ■ なぜ必要か
    # - Terraformはstateが壊れると復旧が困難
    # - ロックなし = 本番事故リスク
    dynamodb_table = "fridge-management-terraform-locks"

    # ■ 暗号化
    # - S3上のstateファイルは機密情報を含む可能性あり
    # - IAM情報 / ARN / 環境変数が含まれる
    encrypt = true
  }
}
