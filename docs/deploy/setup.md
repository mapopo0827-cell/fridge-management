# Production Deployment Setup (Image Runtime Only)

## 1. Principle (must follow)

- EC2 is runtime only.
- Never run `docker build` on EC2.
- Build and push images only in GitHub Actions.
- Deploy only by updating image tags and running `docker compose pull && docker compose up -d`.
- `latest` tag is prohibited. Use immutable tags (`git SHA` or release version).

## 2. EC2 bootstrap (one-time)

1. Attach IAM role with these minimum permissions:
   - `AmazonSSMManagedInstanceCore`
   - ECR pull permissions (`ecr:GetAuthorizationToken`, `ecr:BatchGetImage`, `ecr:GetDownloadUrlForLayer`)
2. Security Group:
   - allow `80/tcp` from ALB or trusted source
   - deny public SSH (`22/tcp`) if Session Manager is used
3. Install runtime packages:

```bash
sudo yum update -y
sudo yum install -y docker git
sudo systemctl enable --now docker
sudo usermod -aG docker ec2-user
```

4. Install Docker Compose plugin (v2).

## 3. Repository placement on EC2

```bash
cd /home/ec2-user
git clone <your-repo>
cd fridge-management/infra
```

Only compose and nginx configs are needed at runtime. Application source build is not used.

## 4. Runtime env file (infra/.env)

Create `infra/.env` and set immutable image tags.

```dotenv
COMPOSE_PROJECT_NAME=fridge-management
APP_PORT=80

APP_IMAGE=111122223333.dkr.ecr.ap-northeast-1.amazonaws.com/fridge-management/backend:<GIT_SHA>
FRONTEND_IMAGE=111122223333.dkr.ecr.ap-northeast-1.amazonaws.com/fridge-management/frontend:<GIT_SHA>
QUEUE_IMAGE=111122223333.dkr.ecr.ap-northeast-1.amazonaws.com/fridge-management/backend:<GIT_SHA>
```

Set app env files for external services:

- `backend/.env`: managed RDS / ElastiCache endpoint values (`DB_HOST`, `REDIS_HOST`)
- `frontend/.env`: public API endpoint values (`NEXT_PUBLIC_API_BASE_URL`)

## 5. Deploy command (pull only)

```bash
cd /home/ec2-user/fridge-management/infra

docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d --remove-orphans
```

## 6. DB migration

```bash
docker compose -f docker-compose.prod.yml exec app php artisan migrate --force
```

## 7. Verification

```bash
docker compose -f docker-compose.prod.yml ps
curl -f http://127.0.0.1/nginx-health
curl -f http://127.0.0.1/api/health
```

## 8. Anti-patterns (prohibited)

- Running `docker compose build` on EC2
- Using mutable tags (`latest`)
- Mixing local build compose and production compose in the same deploy path
- Mounting local source code into production containers
- Persisting runtime state on EC2 local disk as system of record


sudo mkdir -p /usr/local/lib/docker/cli-plugins

sudo curl -SL https://github.com/docker/compose/releases/latest/download/docker-compose-linux-x86_64 \
  -o /usr/local/lib/docker/cli-plugins/docker-compose

sudo chmod +x /usr/local/lib/docker/cli-plugins/docker-compose

aws ecr get-login-password --region ap-northeast-1 \
| docker login --username AWS --password-stdin 125192672369.dkr.ecr.ap-northeast-1.amazonaws.com
