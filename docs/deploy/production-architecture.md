# Production Deployment Architecture (Improved)

## 1. 改善後アーキテクチャ構成図（文章）

責務は以下の5層に分離する。

- CI
  - GitHub Actions が build/test/push と release_id 発行のみ実施
- Registry
  - ECR が SHA tag 付き immutable image を保管
- Trigger
  - SSM Run Command は deploy.sh を起動するだけ
- Execution
  - EC2 上の deploy.sh が pull/up/verify/rollback/state を実行
- Runtime
  - Docker Compose が nginx/app/frontend/queue/db/redis を維持

これにより CI/CD と実行環境を完全分離する。

## 2. 採用技術と役割再定義

### GitHub Actions
- 責務
  - backend/frontend image の build and push
  - release_id と image URI を生成
  - SSM で deploy.sh を呼び出す
- やらないこと
  - docker compose の実行
  - EC2 内の運用判断と rollback

### ECR
- 責務
  - immutable image の保管
- やらないこと
  - mutable tag 運用（latest）

### SSM Run Command
- 責務
  - deploy.sh 実行トリガー
- やらないこと
  - 複雑なデプロイスクリプト実装

### EC2 + Docker Compose
- 責務
  - 実行環境と状態保持
  - release ごとのコンテナ更新
- やらないこと
  - image build

### deploy.sh
- 責務
  - 単一責務のデプロイ実行
  - 冪等性、排他制御、rollback、状態記録
- やらないこと
  - CI 特有のビルド処理

## 3. CI/CDフロー（改善版）

1. GitHub Actions で build and push（SHA tag）
2. image URI と release_id を生成
3. SSM で deploy.sh のみ実行
4. EC2 は infra/.env を単一管理して compose の共通変数を読む
5. deploy.sh が docker compose pull -> up を実行
6. 成功後に prune 実施（168h より古い dangling image）

## 4. docker-compose最適化設計

- image は SHA 固定（APP_IMAGE/FRONTEND_IMAGE/QUEUE_IMAGE）
- depends_on の限界
  - 起動順は保証するが、業務レベルの依存先準備完了は保証しない
- healthcheck 設計
  - app/frontend/queue で軽量ヘルスチェックを定義
  - 重すぎるチェックは避ける
- queue 設計
  - queue 専用 service を維持
  - 起動時の複雑な待機ロジックを削減し、監視と再起動で健全性を担保

## 5. deploy.sh設計（最重要）

- 単一責務
  - deploy/rollback/status 以外を持たない
- 冪等性
  - current_release と同一 release_id は no-op 成功
- rollback
  - デプロイ失敗時に current_release へ自動復旧
  - 明示 rollback コマンドにも対応
- SSM 独立
  - SSM 以外から直接実行しても同一動作

## 6. .env設計（事故防止設計）

- EC2 集約の理由
  - 実行時の単一正本を EC2 側に固定し差分事故を防ぐ
- 分散管理の危険性
  - CI/SSM/EC2 で値が分散すると rollback 時に再現不能になる
- rollback 戦略
  - release ごとの image 定義を /opt/fridge-management/releases に保存
  - current/previous を state ファイルで管理
- Parameter Store 移行時の差分
  - deploy.sh の入力取得元をローカルファイルから取得APIに置換するのみ

## 7. ロールバック設計

- 復旧対象
  - /opt/fridge-management/state/current_release
  - /opt/fridge-management/state/previous_release
  - /opt/fridge-management/releases/<release_id>.env
- 復旧時間
  - 既に pull 済み image があれば数十秒から数分
- 状態責務
  - deploy.sh のみが状態を更新
- CI/CD 影響ゼロ
  - rollback は EC2 ローカル状態だけで完結

## 8. アンチパターン

- SSM にコマンド肥大化を持ち込む
- CI にデプロイロジックを混入する
- latest タグ運用
- compose に環境依存ロジックを埋め込む
- .env の手動編集前提運用

## 9. セキュリティ設計

- SSH 排除理由
  - 操作経路を SSM に統一し監査可能性を上げる
- IAM 最小権限
  - Actions: ECR push と SSM send-command のみ
  - EC2 role: ECR pull と SSM agent 実行に必要な最小権限
- SSM 責務制限
  - deploy.sh 起動のみ許可
- secrets 管理
  - 実行時 secrets は EC2 側で一元管理
  - 将来 Parameter Store/Secrets Manager へ段階移行

## 10. パフォーマンス・スケーラビリティ

- EC2 単一障害点対策
  - state/release ファイル管理を固定し再現性を担保
  - 将来は Auto Scaling や ECS に移行しやすい責務分離を維持
- image pull 時間
  - deploy.sh で pull を先行実施し起動時間を短縮
- ECS/Fargate 互換性
  - immutable image + release_id + execution script の設計を維持できるため移行容易

## 最終目的

小規模開始でも、中規模まで破綻しない CI/CD + インフラ構成を継続可能にする。
