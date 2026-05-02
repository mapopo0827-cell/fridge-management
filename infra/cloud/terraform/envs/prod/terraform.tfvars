# ============================================================
# Terraform Environment Configuration (PROD)
# ============================================================
# ■ 注意
# - このファイルは本番環境のリソース定義に直結する
# - 誤変更 = 即インフラ差分反映リスク
# - CI/CD経由でのみapplyすることを推奨
# ============================================================

aws_region = "ap-northeast-1"

# ------------------------------------------------------------
# Project Identity
# ------------------------------------------------------------
# ■ 全リソースのタグ・命名規則の基準
project    = "fridge-management"

# ■ 環境識別子（IAM / S3 / CloudWatch / DNSに影響）
# ※ prod固定が正しい（dev混在禁止）
environment = "prod"

# ------------------------------------------------------------
# Network (Existing Infrastructure)
# ------------------------------------------------------------
# ■ 既存VPCを利用する設計
# - TerraformでVPCは管理しない（事故防止）
# - 既存ネットワークにデプロイする構成
vpc_id    = "vpc-0208ec83faa574981"

# ■ EC2配置サブネット（Public想定）
subnet_id = "subnet-0bedb21a8721c5b6d"

# ------------------------------------------------------------
# Compute Image
# ------------------------------------------------------------
# ■ AMI固定運用
# - 本番では必ずバージョン管理されたAMIを使用
# - latest指定は禁止（再現性崩壊）
ami_id    = "ami-06e372c0bae1185d1"

instance_type = "t3.small"

# ------------------------------------------------------------
# Access Control
# ------------------------------------------------------------
# ■ SSHキー
# - null = SSM運用前提（推奨）
# - SSH運用は禁止推奨
key_name = null

# ------------------------------------------------------------
# Observability
# ------------------------------------------------------------
# ■ CloudWatchログ出力
# - true: EC2ログ収集を有効化
# - 本番では必須推奨
enable_cloudwatch_logs = true

# ------------------------------------------------------------
# Storage Access
# ------------------------------------------------------------
# ■ S3アクセス権
# - アプリのアップロード機能用
# - 最小権限IAMで制御される前提
enable_app_storage_access = true

# ------------------------------------------------------------
# S3 Bucket Naming
# ------------------------------------------------------------
# ■ アップロードバケット命名プレフィックス
# - 実際のbucket名はランダムsuffix付きで生成される
s3_bucket_name_prefix = "fridge-management-upload-prod"

# ------------------------------------------------------------
# DNS / Domain
# ------------------------------------------------------------
# ■ Route53 Hosted Zone（既存ドメイン）
# - Terraformでzoneは作らず参照する前提
route53_zone_name = "fridge-management.com"

# ■ アプリケーション公開ドメイン
# - CloudFront + Route53 aliasで公開
app_domain_name   = "app.fridge-management.com"

# ■ CloudFront Origin
origin_domain_name = "fridge-management.com"

# ------------------------------------------------------------
# Application Deployment
# ------------------------------------------------------------
# ■ Docker Compose設定
# - S3からEC2起動時に取得される
compose_config_bucket_name = "fridge-management-config-prod"
compose_config_key         = "docker-compose.prod.yml"

# ------------------------------------------------------------
# CDN / Edge Configuration
# ------------------------------------------------------------
# ■ Origin Shield
# - CloudFrontオリジン保護リージョン
origin_shield_region   = "ap-northeast-1"

# ■ CloudFront価格帯
# - PriceClass_100: 日本 + 北米のみ（コスト最適）
cloudfront_price_class = "PriceClass_100"

route53_zone_id = "Z00401881EAN3MRIM4R0S"