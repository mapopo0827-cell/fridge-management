# =========================================================

# ① EC2インスタンス作成（ここ超重要）

# =========================================================

# ▼ 必ずやること

① IAMロールを設定
→ AmazonSSMManagedInstanceCore を付与

② セキュリティグループ
→ 22番ポート（SSH）は開けない
→ 80番だけ開ける

③ AMI
→ Amazon Linux 2 or 2023

# =========================================================

# ② フリートマネージャーで接続

# =========================================================

AWSコンソール
↓
EC2
↓
対象インスタンス選択
↓
「接続」
↓
「Session Manager」
↓
接続

# これでターミナルが開く（SSH不要）

# =========================================================

# ③ Dockerインストール

# =========================================================

sudo yum update -y
sudo yum install -y docker git

sudo systemctl start docker
sudo systemctl enable docker

# 権限付与

sudo usermod -aG docker ec2-user

# 一旦セッション切る（重要）

exit

# 再接続（Session Managerでもう一回入る）

# =========================================================

# ④ Docker Composeインストール

# =========================================================

sudo curl -L "https://github.com/docker/compose/releases/download/v2.27.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose

sudo chmod +x /usr/local/bin/docker-compose

docker-compose version

# =========================================================

# ⑤ プロジェクト取得

# =========================================================
sudo su - ec2-user
cd /home/ec2-user

git clone <your-repo>
cd fridge-management/infra

cd ~
mkdir -p ~/.local/bin
VERSION=1.27.0
curl -LO https://github.com/casey/just/releases/download/${VERSION}/just-${VERSION}-x86_64-unknown-linux-musl.tar.gz
tar -xzf just-${VERSION}-x86_64-unknown-linux-musl.tar.gz
mv just ~/.local/bin/
echo 'export PATH=$HOME/.local/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
just --version

sudo su - ec2-user
curl -fsSL https://get.pnpm.io/install.sh | sh -
export PNPM_HOME="$HOME/.local/share/pnpm"
export PATH="$PNPM_HOME:$PATH"
echo 'export PNPM_HOME="$HOME/.local/share/pnpm"' >> ~/.bashrc
echo 'export PATH="$PNPM_HOME:$PATH"' >> ~/.bashrc
echo 'export PNPM_HOME="$HOME/.local/share/pnpm"' >> ~/.bash_profile
echo 'export PATH="$PNPM_HOME:$PATH"' >> ~/.bash_profile
source ~/.bashrc
pnpm -v


# =========================================================

# ⑥ .env 作成（infra）

# =========================================================

just setup
nano .env

# ▼ 必須設定

POSTGRES_DB=fridge_management
POSTGRES_USER=fridge_management
POSTGRES_PASSWORD=securepassword

APP_IMAGE=your-dockerhub/app:latest
FRONTEND_IMAGE=your-dockerhub/frontend:latest

# =========================================================

# ⑦ Laravel .env

# =========================================================

cd ../backend

cp .env.example .env
nano .env

APP_ENV=production
APP_DEBUG=false
APP_URL=http://<EC2のIP>

DB_HOST=db
DB_PORT=5432
DB_DATABASE=fridge_management
DB_USERNAME=fridge_management
DB_PASSWORD=securepassword

REDIS_HOST=redis

# =========================================================

# ⑧ フロント .env

# =========================================================

cd ../frontend

cp .env.example .env
nano .env

NEXT_PUBLIC_API_BASE_URL=http://<EC2のIP>/api

# =========================================================

# ⑨ コンテナ起動

# =========================================================

cd ../infra

docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d

# =========================================================

# ⑩ DBマイグレーション

# =========================================================

docker compose -f docker-compose.prod.yml exec app php artisan migrate --force

# =========================================================

# ⑪ 動作確認

# =========================================================

curl http://localhost

# or ブラウザ

# http://<EC2のIP>
