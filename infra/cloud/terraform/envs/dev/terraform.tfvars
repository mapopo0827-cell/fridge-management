aws_region = "ap-northeast-1"
project    = "fridge-management"
environment = "dev"

vpc_id    = "vpc-xxxxxxxx"
subnet_id = "subnet-xxxxxxxx"
ami_id    = "ami-xxxxxxxx"

instance_type = "t3.medium"
key_name      = null
enable_cloudwatch_logs = true
enable_app_storage_access = true
enable_admin_sg = true

s3_bucket_name_prefix = "fridge-management-upload-dev"

route53_zone_name = "example.com"
app_domain_name   = "app.example.com"

compose_config_bucket_name = "fridge-management-config-dev"
compose_config_key         = "docker-compose.prod.yml"

origin_shield_region   = "ap-northeast-1"
cloudfront_price_class = "PriceClass_200"