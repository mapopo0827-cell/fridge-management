aws_region = "ap-northeast-1"
project    = "fridge-management"
environment = "dev"

vpc_id    = "vpc-0208ec83faa574981"
subnet_id = "subnet-0bedb21a8721c5b6d"
ami_id    = "ami-06e372c0bae1185d1"

instance_type = "t3.small"
key_name      = null
enable_cloudwatch_logs = true
enable_app_storage_access = true

s3_bucket_name_prefix = "fridge-management-upload-prod"

route53_zone_name = "fridge-management.com"
app_domain_name   = "app.fridge-management.com"

compose_config_bucket_name = "fridge-management-config-prod"
compose_config_key         = "docker-compose.prod.yml"

origin_shield_region   = "ap-northeast-1"
cloudfront_price_class = "PriceClass_100"