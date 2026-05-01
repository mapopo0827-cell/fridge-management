# ----------------------------
# 基本設定（環境識別）
# ----------------------------
aws_region  = "ap-northeast-1"   # デプロイ先リージョン（東京）
project     = "fridge-management" # プロジェクト識別子（タグ・命名に使用）
environment = "dev"              # 環境種別（dev / stg / prod）

# ----------------------------
# ネットワーク（既存VPC前提）
# ----------------------------
vpc_id    = "vpc-xxxxxxxx"       # 既存VPCにデプロイ（TerraformでVPC管理しない設計）
subnet_id = "subnet-xxxxxxxx"    # EC2配置先サブネット

# ----------------------------
# EC2（アプリ実行基盤）
# ----------------------------
ami_id         = "ami-xxxxxxxx"  # ベースOSイメージ（Docker前提）
instance_type  = "t3.medium"     # dev環境はコストと性能のバランス
key_name       = null            # SSH禁止設計（SSM運用前提）

enable_cloudwatch_logs    = true  # ログ監視ON（運用デバッグ用）
enable_app_storage_access = true  # S3アップロード機能を有効化
enable_admin_sg           = true  # SSM用管理SGを付与

# ----------------------------
# S3（アップロードバケット）
# ----------------------------
s3_bucket_name_prefix = "fridge-management-upload-dev"
# ※ suffixはTerraform randomで付与（衝突回避）

# ----------------------------
# DNS（Route53）
# ----------------------------
route53_zone_name = "example.com"   # 既存ドメイン（Terraform管理外推奨）
app_domain_name   = "app.example.com" # CloudFront公開ドメイン

# ----------------------------
# コンテナ起動設定
# ----------------------------
compose_config_bucket_name = "fridge-management-config-dev"
compose_config_key         = "docker-compose.dev.yml"

# ----------------------------
# CloudFront（エッジ配信）
# ----------------------------
origin_shield_region   = "ap-northeast-1" # オリジン保護リージョン
cloudfront_price_class = "PriceClass_200"  # 日本＋APAC中心（コスト最適化）
