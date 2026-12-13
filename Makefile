.PHONY: lint test-backend test-frontend migrate upgrade db-clear db-connect prod-upgrade

BACKEND_DIR = backend
FRONTEND_DIR = frontend

lint: ## backend(ty & import-linter & ruff) + frontend(typecheck & oxlint & oxfmt)
	cd $(BACKEND_DIR) && uv run ty check
	cd $(BACKEND_DIR) && uv run lint-imports
	cd $(BACKEND_DIR) && uv run ruff check --fix .
	cd $(FRONTEND_DIR) && npm run typecheck
	cd $(FRONTEND_DIR) && npx oxlint --type-aware --deny-warnings src/
	cd $(FRONTEND_DIR) && npx oxfmt --check src/

test-backend: ## backendのテストを実行
	cd $(BACKEND_DIR) && uv run pytest -v

test-frontend: ## frontendのテストを実行
	cd $(FRONTEND_DIR) && npm test

upgrade: ## データベースを最新バージョンにアップグレード
	cd $(BACKEND_DIR) && uv run alembic upgrade head

db-clear: ## データベースの全テーブルを削除
	@echo "全テーブルを削除します。よろしいですか? [y/N]" && read ans && [ "$$ans" = "y" ] || (echo "中止" && exit 1)
	docker compose exec db sh -c 'psql -U $$POSTGRES_USER $$POSTGRES_DB -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"'

db-connect: ## PostgreSQL CLIに接続
	docker compose exec db sh -c 'psql -U $$POSTGRES_USER $$POSTGRES_DB'

prod-upgrade: ## Neon本番DBにマイグレーション実行
	cd $(BACKEND_DIR) && VERCEL_ENV=production uv run alembic upgrade head
